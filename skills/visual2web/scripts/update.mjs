import { execFileSync } from "node:child_process";
import { existsSync, lstatSync, mkdirSync, mkdtempSync, readFileSync,
  renameSync, copyFileSync, rmSync, readdirSync } from "node:fs";
import { homedir, tmpdir } from "node:os";
import { basename, dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const repository = "percyacosta-mal/Visual2Web";
const source = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const home = homedir();
const codexLegacy = join(process.env.CODEX_HOME || join(home, ".codex"), "skills");
const roots = {
  codex: join(home, ".agents", "skills"),
  claude: join(home, ".claude", "skills"),
  antigravity: join(home, ".gemini", "config", "skills"),
};
const oldName = "web-desde-referencias";
const name = "visual2web";
const files = ["SKILL.md", "VERSION", "agents/openai.yaml", "scripts/update.mjs",
  "references/analisis.md", "references/desarrollo.md", "references/entrega.md",
  "references/pruebas.md"];
const read = path => readFileSync(path, "utf8").trim();

function version(value) {
  if (!/^\d+\.\d+\.\d+$/.test(value)) throw Error("Versión estable inválida.");
  return value;
}

function compare(a, b) {
  const right = b.split(".").map(Number);
  const left = a.split(".").map(Number);
  for (let i = 0; i < 3; i++) {
    if (left[i] !== right[i]) return left[i] - right[i];
  }
  return 0;
}

function validate(folder) {
  if (!lstatSync(folder).isDirectory()) throw Error("Se requiere una carpeta real.");
  for (const file of files) {
    const path = join(folder, file);
    if (!lstatSync(path).isFile() || !read(path)) throw Error("Archivo inválido: " + file);
  }
  if (!/^name: visual2web\s*$/m.test(read(join(folder, "SKILL.md"))))
    throw Error("El paquete no es Visual2Web.");
  return version(read(join(folder, "VERSION")));
}

async function latest() {
  const response = await fetch("https://api.github.com/repos/" + repository + "/releases/latest", {
    signal: AbortSignal.timeout(10000),
    headers: { "User-Agent": "Visual2Web-updater" },
  });
  if (!response.ok) throw Error("GitHub no pudo comprobar la versión. HTTP " + response.status);
  const release = await response.json();
  const tag = release.tag_name;
  if (release.draft || release.prerelease || !tag.startsWith("v"))
    throw Error("No se encontró una versión estable.");
  return { number: version(tag.slice(1)), notes: release.body || "" };
}

function paths(root) {
  const dirs = [root];
  if (root === roots.codex && codexLegacy !== root) dirs.push(codexLegacy);
  const existing = dirs.flatMap(dir => [join(dir, name), join(dir, oldName)]).filter(existsSync);
  if (existing.length > 1) throw Error("Hay varias instalaciones. Revisa sus preferencias antes de continuar.");
  const previous = existing[0];
  if (previous && (!lstatSync(previous).isDirectory() ||
      !read(join(previous, "SKILL.md")).split(/\r?\n/).includes("name: " + basename(previous))))
    throw Error("La carpeta existente no corresponde a esta skill.");
  return { previous, target: join(root, name) };
}

// Keep recovery copies outside the folders scanned by skill loaders.
function replace(packageDir, root, restoring = false) {
  const next = validate(packageDir);
  const { previous, target } = paths(root);
  if (previous && basename(previous) === name && !restoring) {
    const current = validate(previous);
    if (compare(next, current) <= 0) {
      console.log("Ya está instalada la versión " + current + " o una superior a la solicitada.");
      return;
    }
  }
  const state = join(dirname(root), "visual2web-backups");
  mkdirSync(root, { recursive: true });
  mkdirSync(state, { recursive: true, mode: 0o700 });
  const lock = join(state, ".lock");
  mkdirSync(lock);
  try {
    if (paths(root).previous !== previous) throw Error("La instalación cambió. Vuelve a intentarlo.");
    const staging = mkdtempSync(join(state, ".stage-"));
    try {
      for (const file of files) {
        mkdirSync(dirname(join(staging, file)), { recursive: true });
        copyFileSync(join(packageDir, file), join(staging, file));
      }
      const preferences = previous && join(previous, "PREFERENCES.md");
      if (preferences && existsSync(preferences)) {
        if (!lstatSync(preferences).isFile()) throw Error("Revisa PREFERENCES.md.");
        copyFileSync(preferences, join(staging, "PREFERENCES.md"));
      }
      validate(staging);
      let backup;
      if (previous) {
        backup = join(state, Date.now() + "-" + basename(previous));
        renameSync(previous, backup);
        console.log("Respaldo privado:", backup);
      }
      try {
        renameSync(staging, target);
      } catch (error) {
        if (backup) renameSync(backup, previous);
        throw error;
      }
      console.log("Visual2Web " + next + " instalada en", target);
    } finally {
      if (existsSync(staging)) rmSync(staging, { recursive: true });
    }
  } finally {
    rmSync(lock, { recursive: true });
  }
}

async function main() {
  const [action = "check", client] = process.argv.slice(2);
  const current = validate(source);
  if (action === "install") {
    if (!Object.hasOwn(roots, client)) throw Error("Indica codex, claude o antigravity.");
    return replace(source, roots[client]);
  }
  const root = dirname(source);
  if (action !== "check" && ![...Object.values(roots), codexLegacy].includes(root))
    throw Error("Ejecuta la acción desde la skill instalada en tu perfil.");
  if (action === "rollback") {
    const state = join(dirname(root), "visual2web-backups");
    const backup = readdirSync(state).filter(n => /^\d+-visual2web$/.test(n)).sort().pop();
    if (!backup) throw Error("Sin versión previa de Visual2Web. Revisa el respaldo de migración.");
    return replace(join(state, backup), root, true);
  }
  if (!["check", "update"].includes(action)) throw Error("Usa check, install, update o rollback.");
  const release = await latest();
  console.log("Instalada:", current, "Estable:", release.number);
  if (compare(release.number, current) <= 0) return;
  console.log("Actualización disponible. Novedades de GitHub:", release.notes);
  if (action === "check") return;
  const temp = mkdtempSync(join(tmpdir(), "visual2web-"));
  try {
    execFileSync("git", ["clone", "--quiet", "--depth", "1", "--branch", "v" + release.number,
      "https://github.com/" + repository + ".git", temp], { timeout: 120000 });
    const folder = join(temp, "skills", name);
    if (validate(folder) !== release.number) throw Error("La versión descargada no coincide.");
    replace(folder, root);
  } finally {
    rmSync(temp, { recursive: true, force: true });
  }
}

main().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});

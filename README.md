# Visual2Web · Convierte videos y capturas en webs interactivas

Una skill en español para pasar de una referencia visual a una web que puedas compartir por enlace. Analiza el recorrido, distingue observaciones de suposiciones, pregunta lo que falta y prepara un plan en el chat. Tú eliges si necesitas un editor privado, PIN, QR, fecha de apertura o despliegue.

[Descargar versión estable](https://github.com/percyacosta-mal/Visual2Web/releases/latest/download/visual2web.zip) · [Novedades](CHANGELOG.md) · [Leer la skill](skills/visual2web/SKILL.md)

## Instalar o migrar desde el chat

Copia este mensaje en Codex, Claude Code o Antigravity con acceso a archivos y terminal. También sirve si instalaste la antigua `web-desde-referencias`.

```text
Instala Visual2Web en mi perfil del asistente que estoy usando.
https://github.com/percyacosta-mal/Visual2Web
Descarga el ZIP de la última versión estable desde Releases y revisa su contenido.
Si tengo web-desde-referencias, compara mis personalizaciones y conserva mis preferencias
en PREFERENCES.md. Usa el instalador del README para migrar la copia antigua con respaldo.
Comprueba la versión y dime cómo activarla. Si ya tengo Visual2Web, usa su actualizador.
```

La versión anterior necesita esta migración una sola vez. El cambio de nombre del repositorio no cambia archivos ya instalados. La ruta anterior dentro del repositorio también cambió. Comparte el enlace nuevo.

## Instalar con la terminal

Descarga y extrae [visual2web.zip](https://github.com/percyacosta-mal/Visual2Web/releases/latest/download/visual2web.zip). Abre la terminal dentro de la carpeta que contiene `SKILL.md`. Usa Node.js 20 o superior y ejecuta **solo la línea del asistente que usas**.

| Asistente | Instalación o migración | Activación en un chat nuevo |
| --- | --- | --- |
| [Codex](https://developers.openai.com/codex/skills/) | `node scripts/update.mjs install codex` | `$visual2web` |
| [Claude Code](https://code.claude.com/docs/en/skills) | `node scripts/update.mjs install claude` | `/visual2web` |
| [Google Antigravity](https://antigravity.google/docs/migration/workflows-to-skills/) | `node scripts/update.mjs install antigravity` | `/visual2web` |

Desde un clon de este repositorio, entra primero en `skills/visual2web`. El comando install utiliza los archivos de la carpeta descargada. Para obtener la última versión estable, usa el ZIP de Releases.

El instalador busca el nombre antiguo en el perfil elegido y, para Codex, también en su directorio de skills de CODEX_HOME o ~/.codex. Si encuentra dos instalaciones, se detiene para que puedas compararlas. Conserva la carpeta anterior en un directorio privado de respaldos y muestra su ubicación. Para una copia personalizada, pasa tus preferencias a `PREFERENCES.md` antes de la migración. Los cambios hechos directamente en los archivos distribuidos quedan en el respaldo y requieren revisión manual.

## Primer uso

Abre otro chat y adjunta el material que quieras analizar. En Codex puedes empezar así.

```text
$visual2web Quiero convertir estas capturas en una invitación para celular.
Analiza el recorrido y pregúntame lo necesario antes de proponer el roadmap.
```

En Claude Code o Antigravity cambia el inicio por `/visual2web`. Si solo quieres conocer las opciones, inicia la skill sin adjuntos. Si no aparece al instalar, vuelve a abrir el cliente y comprueba la ruta indicada abajo.

La lectura de videos, la reproducción de audio, la terminal y la publicación dependen de las herramientas y permisos de cada asistente. Cuando el cliente no admita video, puedes aportar capturas ordenadas con los tiempos de las transiciones. La guía prioriza servicios gratuitos y requiere comprobar los límites del proyecto.

## Actualizaciones

Puedes pedir en el chat «Usa Visual2Web para comprobar si hay una versión nueva y muéstrame los cambios». Al activar la skill, el asistente también tiene instrucciones de consultar las novedades una vez por conversación si dispone de Node.js, red, terminal y permiso. La consulta lee la última publicación estable de GitHub. La instalación requiere tu autorización. Puedes seguir usando la versión local sin conexión.

Desde la carpeta **ya instalada** que contiene SKILL.md, estos comandos permiten controlar el proceso directamente.

| Acción | Comando |
| --- | --- |
| Consultar versión y novedades | `node scripts/update.mjs check` |
| Instalar la última versión estable | `node scripts/update.mjs update` |
| Recuperar la versión previa de Visual2Web | `node scripts/update.mjs rollback` |

Para actualizar necesitas Git y Node.js 20 o superior. El actualizador descarga en una carpeta temporal la etiqueta de la última Release estable, verifica el nombre, los archivos y la versión, y conserva una copia antes del cambio. Si ya tienes esa versión, termina sin reemplazarla. Abre un chat nuevo después de actualizar. Cada instalación se actualiza por separado.

Los respaldos quedan en `visual2web-backups` junto a la carpeta `skills`. El comando rollback usa el último respaldo de Visual2Web y conserva las preferencias actuales. Para volver al nombre antiguo, mueve la carpeta visual2web fuera de skills y copia el respaldo que termina en `-web-desde-referencias` a su ubicación original con el nombre `web-desde-referencias`.

## Preferencias personales

Crea `PREFERENCES.md` al lado de `SKILL.md` en la copia instalada. Por ejemplo:

```text
Prefiero español de Perú y pruebas primero en Android.
Desactiva las consultas automáticas de actualizaciones.
```

Guarda aquí solo preferencias de uso. Mantén contraseñas, enlaces privados y claves fuera del archivo. El instalador conserva este archivo durante las actualizaciones.

## Instalación manual

Extrae el ZIP y coloca la carpeta completa `visual2web` en la ubicación que corresponda. Verifica que el archivo principal quede exactamente así. El símbolo `~` representa tu carpeta de usuario, equivalente a `%USERPROFILE%` en Windows.

| Asistente | Ruta personal |
| --- | --- |
| Codex | `~/.agents/skills/visual2web/SKILL.md` |
| Claude Code | `~/.claude/skills/visual2web/SKILL.md` |
| Antigravity | `~/.gemini/config/skills/visual2web/SKILL.md` |

En otros asistentes compatibles con [Agent Skills](https://agentskills.io/specification), utiliza su directorio de skills y su modo de activación. Si el cliente solo acepta archivos de contexto, aporta SKILL.md y las cuatro guías de references como instrucciones del proyecto. En ese caso, la actualización es manual. Conserva una copia de la versión anterior fuera de la carpeta de skills antes de reemplazarla y vuelve a copiar tus preferencias.

## Publicar una mejora del proyecto

Para quien mantiene el repositorio, la fuente es `skills/visual2web`. Modifica y prueba esa carpeta, aumenta VERSION según el alcance del cambio y registra las novedades en CHANGELOG.md. Usa una versión nueva para cada publicación. Una corrección incrementa el tercer número, una función compatible el segundo y un cambio incompatible el primero.

Después de subir el commit revisado a main, crea una etiqueta con el prefijo v y la misma versión que VERSION. Desde la raíz, sustituye vX.Y.Z por esa etiqueta y ejecuta los comandos siguientes con Git y GitHub CLI autenticado.

```sh
git tag vX.Y.Z
git push origin vX.Y.Z
git archive --format=zip --prefix=visual2web/ -o visual2web.zip vX.Y.Z:skills/visual2web
gh release create vX.Y.Z visual2web.zip --verify-tag --title "Visual2Web vX.Y.Z" --notes "Resumen de los cambios" --latest
```

Verifica la descarga del ZIP y prueba check y update desde una instalación anterior. Los avisos siguen la última Release estable, de modo que puedes revisar cambios en main antes de anunciarlos.

# Web desde referencias

Convierte videos, fotos o capturas en el punto de partida de una web interactiva. Esta skill guía a Codex en español desde el análisis visual hasta las pruebas y la entrega por enlace.

## Instalar en Codex

Copia este mensaje en un chat de Codex con acceso a GitHub. Puedes usarlo desde cualquier carpeta.

```text
$skill-installer Instala esta skill en mi perfil de usuario de Codex para usarla en todos mis proyectos:
https://github.com/percyacosta-mal/web-desde-referencias/tree/main/skills/web-desde-referencias
```

Cuando termine, abre un chat nuevo y escribe `$web-desde-referencias`. Si todavía no aparece, reinicia Codex. Si ya tienes una versión personalizada, conserva una copia antes de reemplazarla.

## Primer proyecto

Adjunta tus capturas o un video y escribe, por ejemplo:

```text
$web-desde-referencias Quiero una invitación que se pueda abrir desde el celular.
Analiza el recorrido de estas capturas. Me interesa conservar el efecto al
desplazar la página y usar mis propias fotos. Pregúntame lo que falte antes
de preparar el plan.
```

En la primera respuesta, Codex debería explicar qué pudo revisar, qué observó y qué está deduciendo. Si solo tienes una imagen, puede proponer cómo animarla y preguntarte qué comportamiento prefieres.

Después de tus respuestas, prepara un plan por fases en el chat. Tú decides si quieres un editor privado, PIN, apertura programada o QR. La guía prioriza opciones gratuitas y pide comprobar los límites antes del despliegue. Publicar en GitHub o Vercel requiere tus propias cuentas y autorización.

## Instalación manual

1. Descarga el [ZIP del repositorio](https://github.com/percyacosta-mal/web-desde-referencias/archive/refs/heads/main.zip) y descomprímelo.
2. Abre la carpeta extraída y entra en `skills`. Copia la carpeta completa `web-desde-referencias` con sus subcarpetas `agents` y `references`.
3. Pégala en la carpeta personal de skills. Créala si hace falta.

| Sistema | Ubicación final del archivo principal |
| --- | --- |
| Windows | `%USERPROFILE%\.agents\skills\web-desde-referencias\SKILL.md` |
| macOS y Linux | `~/.agents/skills/web-desde-referencias/SKILL.md` |

Si Codex no la encuentra, comprueba que `SKILL.md` esté directamente en esa ubicación y que no haya una carpeta duplicada al descomprimir.

## Inspeccionar antes de instalar

El paquete contiene instrucciones en Markdown y metadatos de interfaz en YAML. Puedes leer el [archivo principal](skills/web-desde-referencias/SKILL.md), las [guías por fase](skills/web-desde-referencias/references) y la [documentación oficial de skills de Codex](https://developers.openai.com/codex/skills/).

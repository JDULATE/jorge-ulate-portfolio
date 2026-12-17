# Procedencia de assets

- Retrato original: `D:\5130131602791927104.jpg`, aportado expresamente por Jorge en esta conversación.
- Edición: herramienta integrada `image_gen`, modo edición y fondo transparente. Sin CLI/API de respaldo.
- Salida original de la herramienta: `C:\Users\ulate\.codex\generated_images\01a1944e-b4c5-76c2-b499-282526621759\exec-5abd8fda-e725-4541-a415-296964f58d82.png`.
- Copia de trabajo: `research/portrait-cutout.png`. Asset usado en web: `public/portrait.webp`, optimizado a 1000×1000 con encoder WebP del navegador. No se cambió la composición durante esta optimización.
- Prompt final empleado:

> Use case: background-extraction. Edit target: provided photograph of Jorge. Create a clean transparent-background cutout for a personal portfolio website. Remove ONLY the wall, plant and chair behind him. Preserve his exact facial identity, natural skin, glasses, hair, expression, head position, black shirt and blazer. Do not beautify, redraw, restyle or change his face. Keep original square framing including full existing shoulders and torso, crisp natural hair edges, genuinely transparent alpha outside the person. No text, no objects, no shadow or backdrop.

La extracción con IA puede introducir variaciones pequeñas en bordes o detalle; revisar el retrato antes de publicar. El original suministrado no se sobrescribió.

- Manrope: https://github.com/google/fonts/tree/main/ofl/manrope. Archivo variable original y licencia SIL OFL descargados de Google Fonts. Uso local sin solicitudes a Google en runtime.
- Favicon, calendario, puertas, tirador, previews y tarjeta: dibujos originales en SVG/CSS.
- Capturas `reference-*.png`: evidencia de investigación de la web pública, no assets de la aplicación. No incorporarlas a `dist` ni distribuirlas como diseño propio.

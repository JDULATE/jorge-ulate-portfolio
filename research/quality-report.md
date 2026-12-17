# Validación y límites

Fecha: 31 de octubre de 2026. Entorno: Windows, Edge Chromium 156, Node 24.21.0, npm 11.19.0. La investigación y las pruebas usan perfiles propios; no se reutiliza el navegador personal del usuario.

## Comprobaciones de código

| Comando | Resultado |
|---|---|
| `npm run build` | Correcto: TypeScript y bundle Vite |
| `npm run typecheck` | Correcto |
| `npm run lint` | Correcto |
| `npm test` | 12/12 aprobados, 0 omitidos, 0 fallos, 0 flaky; ejecución final 23:55:03 UTC, duración 45.8 s |
| `npm audit --omit=dev` | 0 vulnerabilidades en dependencias de producción en la revisión realizada |

La instalación completa reportó 15 vulnerabilidades moderadas en dependencias de desarrollo. No se aplicó `audit fix --force` ni una migración de versiones mayores. No implica que la cadena de herramientas esté libre de riesgos; la salida de producción es estática y no sirve estos paquetes como servicios de backend.

## Pruebas de experiencia

Desktop 1440×900, tablet 768×1024 y mobile 390×844, un worker. La suite verifica navegación de puertas, rutas SPA, atrás del navegador, detalles de proyecto, presencia del retrato, ausencia de excepciones de página en el flujo principal, menú móvil, cuatro especialidades, foco dentro del diálogo, restauración del disparador, Escape, giro por botón, tema y pausa persistentes. En touch se usan clic/toque y botones, sin requerir hover.

Axe comprueba etiquetas WCAG 2 A/AA y 2.1 A/AA en portada, tarjeta frente/reverso, contacto, página de automatización en claro y oscuro. Se usa reduced motion en la auditoría para medir estados asentados. La navegación y tarjeta también se prueban con motion normal. No se excluyen reglas ni nodos para ocultar errores. Se corrigieron contraste, historial, ciclo de foco y correspondencia entre etiquetas visibles y nombre accesible. Esto no equivale a una certificación manual completa WCAG.

## Lighthouse real

Se ejecutó contra el build servido en `http://127.0.0.1:4180/`, sin publicar. Informes JSON y HTML conservados en esta carpeta.

| Perfil | Performance | Accessibility | Best practices | SEO | Fecha/hora UTC |
|---|---:|---:|---:|---:|---|
| Móvil predeterminado | 100 | 100 | 100 | 100 | 2026-10-31 23:52:42 |
| Desktop | 100 | 100 | 100 | 100 | 2026-10-31 23:52:57 |

Archivos: `lighthouse-mobile.report.html`, `lighthouse-mobile.report.json`, `lighthouse-desktop.report.html`, `lighthouse-desktop.report.json`. Lighthouse mide la portada; no se afirma que todas las rutas tengan la misma puntuación. Son mediciones locales de laboratorio, no datos de usuarios reales ni garantía de resultados alojados. La categoría adicional experimental de navegación por agentes no forma parte de las cuatro categorías solicitadas ni se presenta como cubierta.

## Revisión visual

Capturas `final-{desktop,tablet,mobile}-{hero,doors,work,project-dialog}.png`. Se inspeccionaron la composición de portada, proporciones de puerta y pantallas de trabajo, además de las capturas de pruebas de la tarjeta. `visual-qa.json` registra HTTP 200, rutas y ausencia de desbordamiento horizontal en los tres tamaños. El retrato se verifica cargado en Playwright (1000 px naturales). Los previews de proyecto son dibujos CSS, no capturas de productos reales.

## Entrega y restricciones

- No se publicó ni se modificó DNS, hosting o cuentas externas.
- Se conserva el HTML original en `research/original.html`; el archivo fuente en D: no fue sobrescrito.
- No se incorporaron assets ni código de la referencia al sitio.
- La tarjeta de la referencia quedó en carga durante la observación; la tarjeta final es una solución propia con dos caras CSS y fallback accesible, no una reproducción verificada de su motor 3D.
- No se verificaron Safari, Firefox ni dispositivos físicos. Contraste sobre texturas, navegación por lector de pantalla y zoom extremo merecen una revisión manual adicional antes de publicación.
- Pendientes de contenido y prioridades en README. Sin repositorios específicos o resultados inventados; contacto real por los perfiles suministrados.

## Servidor local

Puerto de revisión: 4180, dirección loopback. El usuario pidió expresamente dejarlo en ejecución al terminar. Para reiniciar: `npm run build` seguido de `npm run preview -- --port 4180`. Alternativamente, `Iniciar-Portafolio.cmd` inicia desarrollo en 5173.

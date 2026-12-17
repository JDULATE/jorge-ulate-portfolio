# Sistema visual de Jorge Ulate

## Dirección

Portafolio cálido y espacial. Conserva del HTML inicial la paleta crema/tinta/coral, el nombre, las cuatro disciplinas y los enlaces personales. La estructura se acerca a la referencia por petición posterior del usuario: portada con calendario y retrato, puertas arqueadas, proyectos amplios y una tarjeta interactiva.

## Tokens

| Token | Claro | Oscuro | Uso |
|---|---|---|---|
| Fondo | `#eee9e2` | `#211f1e` | Escenario |
| Tinta | `#211f1d` | `#f0e9e1` | Texto principal |
| Texto secundario | `#68615b` | `#bdb2a8` | Texto de apoyo |
| Superficie | `#f8f5f0` | `#2c2825` | Fichas y modales |
| Coral legible | `#ac4023` | `#ffa181` | Énfasis y foco |
| Línea | `#d2c8bf` | `#514840` | Separadores |

Puertas: azul `#2e4058`, ciruela `#65505d`, salvia `#747f69`, arcilla `#a75e37`. La placa usa una gradación dorada y texto oscuro. Los colores son decorativos, cada área tiene nombre visible y etiqueta accesible.

## Tipografía y composición

Manrope variable, alojada localmente, licencia SIL OFL incluida. Georgia del sistema en palabras editoriales, sin descargar fuentes propietarias. Hero 43–73 px; títulos fluidos de hasta 94 px; cuerpo 12–18 px. El texto decorativo de los mockups es pequeño para representar una interfaz dentro de un monitor; la información real aparece fuera del mockup. Contenedor máximo 1320 px; márgenes 72/32/20 px según viewport.

## Motion

| Elemento | Implementación propia | Tiempo |
|---|---|---|
| Entrada | Píldoras escalonadas y salida vertical; sin porcentaje ficticio | 1450 ms total |
| Calendario | Hoja CSS 3D con eje superior; anillas y capas | 1250 ms cada 3100 ms |
| Retrato | Fade y desplazamiento inicial | 1400 ms |
| Reveal | IntersectionObserver de una sola entrada | Opacidad 800 ms, posición 1000 ms |
| Puertas | Perspectiva, giro de hoja y manilla | Hover 1000 ms; navegación tras 800 ms |
| Transición de área | Plano de color que asciende | 800 ms |
| Diálogos | Opacidad, leve escala y desplazamiento | 400 ms |
| Tarjeta | Inclinación por puntero y giro explícito de dos caras | Interpolación 300 ms |

Curva principal: `cubic-bezier(.18,1,.3,1)`. No se necesita GSAP, WebGL ni three.js: CSS y React cubren las interacciones sin añadir un motor de render.

## Accesibilidad

`prefers-reduced-motion` y control persistente de pausa. El sistema tiene prioridad. Con movimiento reducido no hay preloader, giro automático de calendario, cursor flotante, transición de puertas ni rotación de tarjeta: el contenido del reverso se intercambia sin movimiento. Hover es mejora opcional; todos los accesos funcionan por clic, teclado y toque. Los modales usan dialog nativo, Escape, bloqueo de fondo, ciclo de foco y restauración del disparador. Skip link y foco visible. Las ilustraciones no sustituyen el contenido textual.

## Contenido y assets

El retrato fue suministrado por el usuario. Se realizó extracción de fondo con la herramienta integrada de imágenes y se optimizó a WebP preservando alfa; filtro monocromo aplicado en CSS. Prompt completo en `asset-provenance.md`. No hay fotos ni vídeos de terceros. Los previews son conceptos CSS y se etiquetan como tales. No se inventan resultados, años, evaluaciones ni repositorios. Experiencia laboral proviene del HTML suministrado, pendiente de reconfirmación antes de publicar.

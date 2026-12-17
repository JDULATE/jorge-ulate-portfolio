# Jorge Ulate · Portafolio

React + TypeScript + Vite. Implementación propia inspirada en la composición e interacciones públicas de therishithakor.com, con fotografía e identidad de Jorge. Publicado con GitHub Pages: https://jdulate.github.io/jorge-ulate-portfolio/

## Ejecutar

Requisito: Node 22.12+ o 24+ para Vite 7; se verificó con Node 24.21.0 y npm 11.19.0.

```powershell
cd D:\jorge-ulate-portfolio
npm ci
npm run dev
```

Para revisar el build:

```powershell
npm run build
npm run preview -- --port 4180
```

Abrir http://127.0.0.1:4180/. El servidor sirve únicamente en loopback. No abrir `index.html` con doble clic: necesita Vite o un servidor estático para el build.

## Comprobaciones

```powershell
npm run typecheck
npm run lint
npm run build
npm test
```

Playwright usa el Edge instalado en Windows. Cambiar `launchOptions.executablePath` en `playwright.config.ts` para otro sistema o usar `channel: 'chrome'` con un navegador compatible instalado. No se descarga un navegador automáticamente. Viewports: 1440×900, 768×1024 y 390×844. Casos: puertas, rutas, atrás, detalles de proyecto, diálogo de habilidades, foco, Escape, persistencia de tema/pausa, menú y axe AA. Informes en `research/test-results.json` y `playwright-report/`.

Lighthouse:

```powershell
$env:CHROME_PATH='C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe'
npx lighthouse http://127.0.0.1:4180/ --output=json --output=html --output-path=research/lighthouse-mobile --chrome-flags="--headless --no-sandbox" --quiet
```

Resultados reales y límites en `research/quality-report.md`.

## Arquitectura

- `src/main.tsx`: navegación SPA por hash, portada, timeline, proyectos, modales y preferencias.
- `src/data.ts`: contenido editable, disciplinas y enlaces verificados por el material aportado.
- `src/style.css`: diseño adaptable, dibujo CSS y motion con fallback reducido.
- `public/portrait.webp`: foto recortada del usuario. `public/fonts/`: Manrope y licencia.
- `research/`: auditoría, sistema visual, procedencia, pruebas y límites. `original.html` conserva una copia intacta de la base recibida.
- `tests/`: comprobaciones de experiencia reales con Playwright y axe.

Rutas: `#/`, `#/story`, `#/work/software`, `#/work/it`, `#/work/automation`, `#/work/ai`. Anclas `#doors` y `#main` conservan la portada y funcionan con historial. Rutas desconocidas ofrecen regreso al inicio. Sin backend, analítica ni formulario que simule enviar mensajes. Contacto mediante LinkedIn; GitHub abre el perfil real. No hay variables de entorno ni claves.

## Despliegue

**GitHub Pages (activo):** el workflow `.github/workflows/deploy.yml` construye y publica `dist` en cada push a `main`.

### Alternativas

**Vercel:** importar este directorio como proyecto Vite; comando `npm run build`, salida `dist`. Se incluye `vercel.json`. No requiere variables. Cuando se autorice publicar, añadir el dominio propio en Settings → Domains y aplicar los registros DNS que indique Vercel; no se ha inventado un dominio ni cambiado DNS.

**GitHub Pages:** ejecutar `npm ci` y `npm run build` en el pipeline y publicar solo `dist` mediante Pages. `base: './'` y rutas por hash permiten servir bajo un subdirectorio sin reescrituras. En Settings → Pages elegir GitHub Actions; añadir el dominio personalizado solo después de verificar propiedad y configurar DNS/HTTPS. No se creó ni se empujó un repositorio.

## Contenido pendiente, por prioridad

1. Los proyectos provienen de los repositorios públicos de github.com/JDULATE (descripción, lenguaje y alcance tomados de sus README). `public/projects/*.jpg` son capturas de las páginas públicas de cada repo en GitHub; sustituir por capturas de las aplicaciones en ejecución cuando existan.
2. Certificaciones agregadas desde una captura de LinkedIn (5 certificados; sin enlaces de credencial). Oracle Agentic AI Foundations Associate figura como examen pendiente. LinkedIn no se pudo leer automáticamente (bloquea clientes automatizados): cargo, fechas y estudios no se añadieron. Pasar esos datos para completar «Mi historia».
3. Mención del TEC confirmada por Jorge. Correo de contacto: ulatejorge809@gmail.com.
4. Confirmar CV, disponibilidad y dominio antes de añadirlos. No se inventaron.
5. Revisión de Safari/iOS y Firefox en dispositivos reales.

Licencias y tratamiento del retrato: `research/asset-provenance.md`.

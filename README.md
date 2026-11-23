# Portfolio web — Samuel Díaz

Web estática en castellano, diseñada para GitHub Pages y para visualizarse en móvil y ordenador. No utiliza frameworks, gestores de paquetes, cookies ni servicios de terceros para funcionar. Los vídeos y enlaces externos solo se consultan cuando el visitante decide abrirlos.

## Contenido

- `index.html`: página principal (debe quedar en la raíz del repositorio).
- `styles.css` y `script.js`: estilo, navegación, visor de imágenes y reproducción del vídeo.
- `assets/images/`: imágenes reales, convertidas a WebP y optimizadas.
- `assets/video/goner-reel.mp4`: muestra silenciosa de 67 segundos extraída del vídeo de Goner aportado por Samuel. MP4/H.264, 960 × 540.
- `assets/og-cover.jpg`: imagen para la vista previa al compartir el enlace.
- `portfolio-samuel-diaz.pdf`: versión interactiva del portfolio en PDF.
- `.nojekyll`: archivo para servir el proyecto como sitio estático.

## Publicar con GitHub Pages (sin instalar nada)

1. Entra en [GitHub](https://github.com/) con tu cuenta y crea un repositorio **público** llamado, por ejemplo, `portfolio`.
2. Descarga el ZIP y **descomprímelo** en tu ordenador.
3. En el repositorio pulsa **Add file → Upload files**. Arrastra **el contenido descomprimido**, incluyendo `index.html`, `styles.css`, `script.js`, `assets` y el PDF. No subas únicamente el archivo ZIP: GitHub Pages necesita los archivos extraídos. Confirma con **Commit changes**.
4. Ve a **Settings → Pages**. En **Build and deployment**, selecciona **Deploy from a branch**; rama `main`, carpeta `/(root)`; pulsa **Save**.
5. Tu dirección será `https://TU_USUARIO.github.io/portfolio/` (cambia `TU_USUARIO` por tu nombre real de usuario de GitHub). Si el repositorio tiene otro nombre, cambiará la última parte de la URL.
6. Cuando aparezca el enlace publicado en la configuración de Pages, ábrelo desde un móvil y un ordenador. Comprueba especialmente las galerías, el vídeo de Goner y el PDF.
7. **Comparte la URL**, no el `.html` como adjunto de correo o WhatsApp.

Documentación oficial: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Mejorar la vista previa al compartir por WhatsApp

Al publicarlo, edita la etiqueta `og:image` de `index.html` y sustituye `assets/og-cover.jpg` por la URL **completa y HTTPS** que corresponda al alojamiento real, por ejemplo:

`https://TU_USUARIO.github.io/portfolio/assets/og-cover.jpg`

Esto aumenta la probabilidad de que los servicios de mensajería muestren una miniatura. La vista previa final depende de cada plataforma y de sus sistemas de caché.

## Privacidad y derechos de publicación

La web incluye trabajos de Goner y Lúmina y el reel silencioso comprimido a partir del archivo aportado. GitHub Pages lo hace **públicamente accesible**, por lo que **debes confirmar que tienes autorización para publicar tanto las imágenes como el vídeo de Goner**, especialmente si alguna parte todavía es confidencial. La identificación del archivo original como *Unannounced Game* no es suficiente para determinar los permisos.

El teléfono personal no se muestra en la web pública por privacidad. El contacto se realiza mediante correo, ArtStation y LinkedIn. El PDF descargable conserva el número de contacto que figuraba en el documento que aportaste; si no quieres que sea público, conviene retirarlo del PDF antes de subir el sitio.

Las comparaciones de fotorealismo identifican por separado las fotografías de referencia y las recreaciones 3D. No redistribuyas fotografías de terceros sin comprobar sus permisos.

## Cambios rápidos

- Nombre, textos y enlaces: `index.html`.
- Colores y espaciado: `styles.css`, variables `:root`.
- Galería, menú y controles: `script.js`.
- Imágenes: sustituye los archivos de `assets/images/` manteniendo sus nombres, o actualiza las rutas del HTML.
- Vídeo de Goner: `assets/video/goner-reel.mp4`.
- Vídeo de Lúmina: el botón abre el tráiler oficial disponible en la página de Steam. Para incrustar un reproductor de YouTube/Vimeo, necesitarás la URL pública exacta del vídeo.

## Diseño / compatibilidad

Diseño fluido para 320 px y superiores, menú adaptable, HTML semántico, galerías con teclado, flechas y gestos táctiles, imágenes WebP con carga diferida, vídeo MP4/H.264 con `playsinline`, compatibilidad con preferencias de movimiento reducido. No necesita proceso de compilación ni una cuenta en un proveedor de hosting distinto de GitHub.

# GymSis – Tu mejor amiga fitness ♡

App fitness y bienestar pensada para mujeres: entrenos, temporizador, agua, comidas, hábitos, calendario, progreso y recordatorios. Funciona en el navegador y se puede instalar en el teléfono como app (PWA).

Todos los datos se guardan **solo en tu dispositivo** (almacenamiento del navegador). No hay servidores ni cuentas.

## Contenido del repositorio

```
index.html              La app completa (HTML, CSS y JavaScript)
manifest.webmanifest    Datos para instalarla como app
sw.js                   Service worker (funciona sin conexión)
icons/                  Iconos (SVG y PNG de 180, 192 y 512 px, y versión maskable)
.github/workflows/      Publicación automática en GitHub Pages
```

## Publicar en GitHub Pages (paso a paso)

1. En GitHub pulsa **New repository**. Ponle un nombre (por ejemplo `gymsis`), déjalo **Public** y créalo sin README.
2. Sube los archivos. Dos opciones:
   - **Sin instalar nada:** en el repositorio vacío elige **uploading an existing file** y arrastra todo el contenido de esta carpeta, incluida la carpeta `.github` y la carpeta `icons`. Pulsa **Commit changes**.
   - **Con Git:**
     ```bash
     git init
     git add .
     git commit -m "GymSis v1"
     git branch -M main
     git remote add origin https://github.com/TU_USUARIO/gymsis.git
     git push -u origin main
     ```
3. Ve a **Settings → Pages**. En **Source** elige **GitHub Actions**.
4. Abre la pestaña **Actions** y espera a que termine "Publicar en GitHub Pages" (1 a 2 minutos). Si no arrancó, entra al flujo y pulsa **Run workflow**.
5. Tu app estará en `https://TU_USUARIO.github.io/gymsis/`.

Cada vez que subas cambios a la rama `main` se vuelve a publicar sola.

## Instalarla en el teléfono

- **Android (Chrome):** abre la dirección, menú ⋮ → **Instalar app** o **Añadir a pantalla de inicio**.
- **iPhone (Safari):** abre la dirección, botón **Compartir** → **Añadir a pantalla de inicio**.

## Probarla en tu computadora

```bash
python3 -m http.server 8000
```

Abre `http://localhost:8000`. No la abras con doble clic en el archivo, porque así no funciona el modo sin conexión.

## Publicar una actualización

1. Cambia lo que necesites en `index.html`.
2. En `sw.js` sube el número de versión (`gymsis-v1` → `gymsis-v2`) para que los teléfonos descarguen la nueva.
3. Sube los cambios a `main`.

## Limitaciones

- **Los datos viven en el navegador.** Si borras los datos del sitio o cambias de teléfono, se pierden. Usa **Perfil → Exportar mis datos** como copia de seguridad.
- Cada dirección web tiene sus propios datos: los de `localhost` no se ven en `github.io`.
- **Alarma y recordatorios:** suenan y avisan con la app abierta o recién minimizada. Una página web no puede avisar con la app cerrada del todo.
- Las tipografías vienen de Google Fonts; sin conexión se usa una letra de respaldo hasta que se guardan.
- Pendientes: fotos de progreso, importar copia de seguridad y unidades imperiales.

## Siguientes pasos posibles

- Sincronizar con una cuenta usando Supabase u otra base de datos.
- Convertirla en app nativa para Android e iOS con Capacitor.
- Separar `index.html` en módulos (React + Vite) si el proyecto crece.

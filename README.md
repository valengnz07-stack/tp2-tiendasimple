# TiendaSimple - TP2 Integrador

Tecnologías Web - Tecnicatura en Informática Aplicada al Diseño Multimedia y Sitios Web (UNL)
Docente: Ing. Risso, Oscar Luis - Año 2026
Alumna: María Valentina González Perona

## Enlaces

- **Frontend publicado:** https://tp2-tiendasimple-bxo2.netlify.app
- **Endpoint del backend:** https://tiendasimple-backend-f6ul.onrender.com/api/productos
- **Repositorio de GitHub:** https://github.com/valengnz07-stack/tp2-tiendasimple
- **Tablero Kanban:** https://github.com/users/valengnz07-stack/projects/1/views/1

Nota: el backend está en el plan gratuito de Render, la primera solicitud puede tardar cerca de un minuto.

## Estructura

- `frontend/`: aplicación React con Vite (Catálogo y Detalle).
- `backend/`: API con Node.js y Express, con su `Dockerfile`.
- `.github/workflows/ci.yml`: pipeline de GitHub Actions que construye la imagen Docker del backend en cada push a `main`.

## Ejecución local

Backend (http://localhost:3000/api/productos):

cd backend
npm install
npm run dev

Frontend (http://localhost:5173):


cd frontend
npm install
npm run dev


Backend con Docker:

docker build -t tiendasimple-backend ./backend
docker run -p 3001:3000 tiendasimple-backend
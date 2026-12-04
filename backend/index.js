const express = require('express');
const cors = require('cors');

const PORT = process.env.PORT || 3000;
const ORIGEN_WEB = process.env.ORIGEN_WEB || 'http://localhost:5173';

const app = express();
app.use(cors({ origin: ORIGEN_WEB }));

const productos = [
  {
    id: 1,
    nombre: 'Juego de sábanas 2 plazas',
    precio: 38900,
    descripcion: 'Algodón percal de 200 hilos, incluye sábana ajustable, bajera y dos fundas.',
    categoria: 'Sábanas',
    stock: 14,
  },
  {
    id: 2,
    nombre: 'Cortinas blackout',
    precio: 52500,
    descripcion: 'Par de paños de 140 x 220 cm que bloquean la luz, con ojales metálicos.',
    categoria: 'Cortinas',
    stock: 9,
  },
  {
    id: 3,
    nombre: 'Mantel antimanchas 8 puestos',
    precio: 27800,
    descripcion: 'Tela resistente al agua y fácil de lavar, medida 160 x 260 cm.',
    categoria: 'Manteles',
    stock: 18,
  },
  {
    id: 4,
    nombre: 'Cubrecama matelassé',
    precio: 74900,
    descripcion: 'Cubrecama liviano de 2 plazas con bordado en relieve, apto para todo el año.',
    categoria: 'Cubrecamas',
    stock: 7,
  },
  {
    id: 5,
    nombre: 'Almohada de fibra siliconada',
    precio: 15600,
    descripcion: 'Relleno hipoalergénico de firmeza media, medida 50 x 70 cm.',
    categoria: 'Almohadas',
    stock: 25,
  },
  {
    id: 6,
    nombre: 'Almohada viscoelástica',
    precio: 29900,
    descripcion: 'Espuma con memoria que se adapta al cuello, con funda desmontable lavable.',
    categoria: 'Almohadas',
    stock: 11,
  },
];

app.get('/api/productos', (req, res) => {
  res.json(productos);
});

app.listen(PORT, () => console.log(`API escuchando en http://localhost:${PORT}`));
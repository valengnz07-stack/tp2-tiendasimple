import { Link, useParams } from 'react-router';
import productos from '../data/productos.js';

function Detalle() {
  const { id } = useParams();
  const producto = productos.find((p) => p.id === Number(id));

  if (!producto) {
    return (
      <section>
        <h1>Producto no encontrado</h1>
        <Link to="/">Volver al catálogo</Link>
      </section>
    );
  }

  return (
    <section className="detalle">
      <h1>{producto.nombre}</h1>
      <p className="precio">${producto.precio.toLocaleString('es-AR')}</p>
      <p>{producto.descripcion}</p>
      <ul>
        <li>Categoría: {producto.categoria}</li>
        <li>Stock disponible: {producto.stock} unidades</li>
      </ul>
      <Link to="/">← Volver al catálogo</Link>
    </section>
  );
}

export default Detalle;
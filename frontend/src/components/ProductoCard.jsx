import { Link } from 'react-router';

function ProductoCard({ producto }) {
  return (
    <article className="card">
      <h2>{producto.nombre}</h2>
      <p className="precio">${producto.precio.toLocaleString('es-AR')}</p>
      <p>{producto.descripcion}</p>
      <Link to={`/producto/${producto.id}`}>Ver detalle</Link>
    </article>
  );
}

export default ProductoCard;
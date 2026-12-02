import productos from '../data/productos.js';
import ProductoCard from '../components/ProductoCard.jsx';

function Catalogo() {
  return (
    <section>
      <h1>Catálogo</h1>
      <div className="grilla">
        {productos.map((p) => (
          <ProductoCard key={p.id} producto={p} />
        ))}
      </div>
    </section>
  );
}

export default Catalogo;
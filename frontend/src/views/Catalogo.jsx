import { useEffect, useState } from 'react';
import ProductoCard from '../components/ProductoCard.jsx';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

function Catalogo() {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function cargarProductos() {
      try {
        const respuesta = await fetch(`${API_URL}/api/productos`);
        if (!respuesta.ok) {
          throw new Error(`Error ${respuesta.status}`);
        }
        const datos = await respuesta.json();
        setProductos(datos);
      } catch {
        setError('No se pudieron cargar los productos. Intentá de nuevo más tarde.');
      } finally {
        setCargando(false);
      }
    }

    cargarProductos();
  }, []);

  if (cargando) {
    return (
      <section>
        <h1>Catálogo</h1>
        <p>Cargando productos...</p>
      </section>
    );
  }

  if (error) {
    return (
      <section>
        <h1>Catálogo</h1>
        <p className="aviso">{error}</p>
      </section>
    );
  }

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

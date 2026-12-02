import { BrowserRouter, Routes, Route, Link } from 'react-router';
import Catalogo from './views/Catalogo.jsx';
import Detalle from './views/Detalle.jsx';

function App() {
  return (
    <BrowserRouter>
      <header className="encabezado">
        <Link to="/">TiendaSimple</Link>
      </header>

      <Routes>
        <Route path="/" element={<Catalogo />} />
        <Route path="/producto/:id" element={<Detalle />} />
        <Route path="*" element={<h1 className="aviso">Página no encontrada</h1>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
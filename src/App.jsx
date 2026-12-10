// Define las rutas de TecnoValle y las vistas que se muestran en cada Outlet.
import { Routes, Route } from 'react-router-dom';

import Layout from './layouts/layout.jsx';
import SectionCatalogo from './sections/SectionCatalogo.jsx';
import SectionCompras from './sections/SectionCompras.jsx';
import Inicio from './pages/Inicio.jsx';
import ProductosFetch from './pages/ProductosFetch.jsx';
import ProductosAxios from './pages/ProductosAxios.jsx';
import Carrito from './pages/Carrito.jsx';
import Resumen from './pages/Resumen.jsx';
import NoEncontrado from './pages/NoEncontrado.jsx';

function App() {
    return (
        <Routes>
            {/* El Layout mantiene visibles el encabezado, la navegación y el pie. */}
            <Route path="/" element={<Layout />}>
                <Route index element={<Inicio />} />

                {/* Cada sección muestra su vista inicial o la pestaña elegida. */}
                <Route path="catalogo" element={<SectionCatalogo />}>
                    <Route index element={<ProductosFetch />} />
                    <Route path="axios" element={<ProductosAxios />} />
                </Route>

                <Route path="compras" element={<SectionCompras />}>
                    <Route index element={<Carrito />} />
                    <Route path="resumen" element={<Resumen />} />
                </Route>

                {/* Las rutas desconocidas muestran el 404 dentro del Layout. */}
                <Route path="*" element={<NoEncontrado />} />
            </Route>
        </Routes>
    );
}

export default App;

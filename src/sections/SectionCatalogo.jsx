import { NavLink, Outlet } from 'react-router-dom';

function SectionCatalogo() {
    return (
        <section className="seccion">
        
        {/* aqui creamos las rutas internas*/}
        <div className="pestañas">
            <NavLink to="/catalogo" end className="pestanas__item">
            Cargados con fetch
            </NavLink>
            <NavLink to="/catalogo/axios" className="pestanas__item">
            Cargados con Axios
            </NavLink>
        </div>

        {/* aqui aparece el fect y axios */}
        <div className="seccion__contenido">
            <Outlet />
        </div>
        </section>
    );
}

export default SectionCatalogo;
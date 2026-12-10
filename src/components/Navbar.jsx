import { useNavigate, useLocation } from 'react-router-dom';

//agregamos botones de navegacion
const BOTONES = [
    { texto: 'Inicio', ruta: '/', exacta: true },
    { texto: 'Vitrina', ruta: '/catalogo', exacta: false },
    { texto: 'Mi carrito', ruta: '/compras', exacta: true },
    { texto: 'Mi pedido', ruta: '/compras/resumen', exacta: true },
];

//agregamos el use navigate y el useLocation
function Navbar() {
    const navigate = useNavigate();
    const { pathname } = useLocation(); 

 //agregamos un boton activo
    const estaActivo = (boton) =>
    boton.exacta ? pathname === boton.ruta : pathname.startsWith(boton.ruta);

    return (
    <nav className="navbar" aria-label="Navegación principal">
        {BOTONES.map((boton) => (
        <button
            key={boton.ruta}
            type="button"
        
            className={`navbar__btn ${estaActivo(boton) ? 'navbar__btn--activo' : ''}`}
            onClick={() => navigate(boton.ruta)}
        >
            {boton.texto}
        </button>
        ))}
    </nav>
    );
}

export default Navbar;

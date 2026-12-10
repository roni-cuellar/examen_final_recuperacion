
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import logo from '../assets/logo-fruti-valle.svg';
import { useCarritoStore } from '../Store/UseCarritoStore.js';


    function Header() {
    const navigate = useNavigate();

    const totalUnidades = useCarritoStore((state) =>
        state.productos.reduce((acumulado, p) => acumulado + p.cantidad, 0)
    );

    useEffect(() => {
        document.title =
        totalUnidades > 0 ? `(${totalUnidades}) Fruti Valle` : 'Fruti Valle';
    }, [totalUnidades]);

    return (
        <header className="header">
        <div className="header__marca">
            <img className="header__logo" src={logo} alt="" />
            <div>
            <h1 className="header__titulo">TecnoValle</h1>
            <p className="header__lema">Lo mejor en tecnologia</p>
            </div>
        </div>

        <button
            type="button"
            className="header__carrito"
            onClick={() => navigate('/compras')}
            aria-label={`Ver carrito, ${totalUnidades} productos`}
        >
            🛒
            {totalUnidades > 0 && (
            <span className="header__burbuja">{totalUnidades}</span>
            )}
        </button>
        </header>
    );
    }

    export default Header;
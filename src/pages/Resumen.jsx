import { useNavigate } from 'react-router-dom';

import { useCarritoStore } from '../store/UseCarritoStore.js';
import { formatearPrecio } from '../utils/formato.js';

function Resumen() {
    const navigate = useNavigate();
    const productos = useCarritoStore((state) => state.productos);
    const total = productos.reduce(
        (acumulado, producto) => acumulado + producto.precio * producto.cantidad,
        0
    );

    return (
        <div className="resumen">
        <h2>Resumen de tu compra</h2>
        {productos.length === 0 ? (
            <div className="estado estado--vacio">
            <p>Agrega productos para ver el total de tu compra.</p>
            <button
                type="button"
                className="btn btn--primario"
                onClick={() => navigate('/catalogo')}
            >
                Ir al catálogo
            </button>
            </div>
        ) : (
            <>
            <dl className="resumen__tabla">
                <dt>Productos ({productos.reduce((cantidad, p) => cantidad + p.cantidad, 0)})</dt>
                <dd>{formatearPrecio(total)}</dd>
                <dt className="resumen__total">Total</dt>
                <dd className="resumen__total">{formatearPrecio(total)}</dd>
            </dl>
            <div className="resumen__acciones">
                <button
                type="button"
                className="btn btn--primario"
                onClick={() => navigate('/compras')}
                >
                Volver al carrito
                </button>
                <button
                type="button"
                className="btn btn--secundario"
                onClick={() => navigate('/catalogo')}
                >
                Seguir comprando
                </button>
            </div>
            </>
        )}
        </div>
    );
}

export default Resumen;

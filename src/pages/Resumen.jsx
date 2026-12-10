// Muestra el total del pedido y permite finalizar la compra.
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { useCarritoStore } from '../store/UseCarritoStore.js';
import { formatearPrecio } from '../utils/formato.js';

function Resumen() {
    const navigate = useNavigate();
    // Conserva la confirmación después de vaciar el carrito.
    const [compraFinalizada, setCompraFinalizada] = useState(false);
    const productos = useCarritoStore((state) => state.productos);
    const vaciarCarrito = useCarritoStore((state) => state.vaciarCarrito);
    const total = productos.reduce(
        (acumulado, producto) => acumulado + producto.precio * producto.cantidad,
        0
    );

    function finalizarCompra() {
        vaciarCarrito();
        setCompraFinalizada(true);
    }

    return (
        <div className="resumen">
        <h2>Resumen de tu compra</h2>
        {productos.length === 0 ? (
            <div className="estado estado--vacio">
            <p role="status">
                {compraFinalizada
                    ? '¡Compra finalizada! Tu carrito está vacío.'
                    : 'Agrega productos para ver el total de tu compra.'}
            </p>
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
                    onClick={finalizarCompra}
                >
                    Finalizar compra
                </button>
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

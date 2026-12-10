import { useNavigate } from 'react-router-dom';

import { useCarritoStore } from '../store/UseCarritoStore.js';
import { formatearPrecio } from '../utils/formato.js';

function Carrito() {
    const navigate = useNavigate();

    const productos = useCarritoStore((state) => state.productos);
    const sumarCantidad = useCarritoStore((state) => state.sumarCantidad);
    const restarCantidad = useCarritoStore((state) => state.restarCantidad);
    const eliminarProducto = useCarritoStore((state) => state.eliminarProducto);

    // Suma el subtotal de cada producto según su cantidad.
    const total = productos.reduce(
        (acumulado, producto) => acumulado + producto.precio * producto.cantidad,
        0
    );

    if (productos.length === 0) {
        return (
        <div className="estado estado--vacio">
            <p>Tu carrito está vacío </p>
            <button
            type="button"
            className="btn btn--primario"
            onClick={() => navigate('/catalogo')}
            >
            Ir al catálogo
            </button>
        </div>
        );
    }

    return (
        <>
        <ul className="carrito">
        {productos.map((producto) => (
            <li key={producto.id} className="carrito__item">
            <img
                src={producto.imagen}
                alt={producto.titulo}
                className="carrito__imagen"
            />

            <div className="carrito__info">
                <h3>{producto.titulo}</h3>
                <p>{formatearPrecio(producto.precio)} c/u</p>
            </div>

            <div className="contador">
                <button
                type="button"
                className="contador__btn"
                onClick={() => restarCantidad(producto.id)}
                aria-label="Restar una unidad"
                >
                −
                </button>
                <span className="contador__valor">{producto.cantidad}</span>
                <button
                type="button"
                className="contador__btn"
                onClick={() => sumarCantidad(producto.id)}
                aria-label="Sumar una unidad"
                >
                +
                </button>
            </div>

            
            <p className="carrito__subtotal">
                {formatearPrecio(producto.precio * producto.cantidad)}
            </p>

            <button
                type="button"
                className="btn btn--peligro"
                onClick={() => eliminarProducto(producto.id)}
            >
                Eliminar
            </button>
            </li>
        ))}
        </ul>
        <p className="carrito__subtotal" aria-live="polite">
            <strong>Total del carrito: {formatearPrecio(total)}</strong>
        </p>
        </>
    );
    }

export default Carrito;

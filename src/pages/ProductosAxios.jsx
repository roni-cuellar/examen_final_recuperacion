import { useState, useEffect } from 'react';
import axios from 'axios';

import { api } from '../services/api.js';
import { useCarritoStore } from '../store/UseCarritoStore.js';
import { formatearPrecio } from '../utils/formato.js';
import { normalizarPortatiles } from '../utils/productos.js';


function ProductosAxios() {
    const [productos, setProductos] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState(null);

    const agregarProducto = useCarritoStore((state) => state.agregarProducto);

    useEffect(() => {
        const controlador = new AbortController();

        const cargarProductos = async () => {
            try {
                // La URL base de api.js ya apunta a la categoría de portátiles.
                const { data } = await api.get('', { signal: controlador.signal });
                setProductos(normalizarPortatiles(data.products));
            } catch (err) {
                if (!axios.isCancel(err)) {
                    setError('No se pudieron cargar los productos. ' + err.message);
                }
            } finally {
                if (!controlador.signal.aborted) setCargando(false);
            }
        };

        cargarProductos();

        // Cancela la solicitud si el usuario sale del catálogo.
        return () => controlador.abort();
    }, []);

    return (
        <div>
        <div className="catalogo__barra">
            <h2 className="catalogo__titulo">
            Portátiles <span className="etiqueta etiqueta--axios">Axios</span>
            </h2>


        </div>

        {cargando ? (
            <div className="estado estado--cargando">
            <span className="spinner" aria-hidden="true"></span>
            Cargando productos con Axios...
            </div>
        ) : error ? (
            <div className="estado estado--error">⚠️ {error}</div>
        ) : (
            <div className="grilla">
            {productos.map((producto) => (
                <article key={producto.id} className="tarjeta">
                <div className="tarjeta__imagen">
                    <img src={producto.imagen} alt={producto.titulo} loading="lazy" />
                </div>
                <span className="tarjeta__categoria">{producto.categoria}</span>
                <h3 className="tarjeta__titulo">{producto.titulo}</h3>
                <p className="tarjeta__precio">{formatearPrecio(producto.precio)}</p>
                <button
                    type="button"
                    className="btn btn--primario"
                    onClick={() => agregarProducto(producto)}
                >
                    Agregar al carrito
                </button>
                </article>
            ))}
            </div>
        )}
        </div>
    );
}

export default ProductosAxios;

// Carga la electrónica de FakeStoreAPI y permite buscarla y agregarla al carrito.
import { useEffect, useState } from 'react';
import { useCarritoStore } from '../store/UseCarritoStore.js';
import { formatearPrecio } from '../utils/formato.js';

const URL_ELECTRONICA = 'https://fakestoreapi.com/products/category/electronics';

function ProductosFetch() {
    // Estados de la petición y valor del buscador.
    const [productos, setProductos] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState(null);
    const [busqueda, setBusqueda] = useState('');

    // Obtiene la acción que agrega un producto al carrito global.
    const agregarProducto = useCarritoStore((state) => state.agregarProducto);

    // Consulta la API al montar el componente y cancela al salir de la página.
    useEffect(() => {
        const controlador = new AbortController();

        async function cargarProductos() {
            try {
                const respuesta = await fetch(URL_ELECTRONICA, {
                    signal: controlador.signal,
                });

                // fetch requiere comprobar explícitamente los errores HTTP.
                if (!respuesta.ok) {
                    throw new Error(`Error HTTP ${respuesta.status}`);
                }

                const datos = await respuesta.json();

                // FakeStoreAPI devuelve un arreglo. El prefijo evita duplicar IDs de DummyJSON.
                setProductos(datos.map((producto) => ({
                    id: `fs-${producto.id}`,
                    titulo: producto.title,
                    precio: producto.price,
                    imagen: producto.image,
                    categoria: 'Electrónica',
                })));
            } catch (err) {
                if (!controlador.signal.aborted) {
                    setError('No se pudieron cargar los productos. ' + err.message);
                }
            } finally {
                if (!controlador.signal.aborted) {
                    setCargando(false);
                }
            }
        }

        cargarProductos();
        return () => controlador.abort();
    }, []);

    // Filtra por nombre sin distinguir mayúsculas ni espacios al inicio o al final.
    const consulta = busqueda.trim().toLowerCase();
    const productosFiltrados = productos.filter((producto) =>
        producto.titulo.toLowerCase().includes(consulta)
    );

    // ---------- RENDER CONDICIONAL ----------
    if (cargando) {
        return (
        <div className="estado estado--cargando">
            <span className="spinner" aria-hidden="true"></span>
            Cargando productos con fetch...
        </div>
        );
    }

    if (error) {
        return <div className="estado estado--error">⚠️ {error}</div>;
    }

    return (
        <div>
        <div className="catalogo__barra">
            <h2 className="catalogo__titulo">
            FakeStoreAPI <span className="etiqueta">fetch</span>
            </h2>

            {/* Input CONTROLADO: su valor vive en el estado "busqueda" */}
            <input
            type="search"
            className="buscador"
            aria-label="Buscar producto por nombre"
            placeholder="Buscar producto..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            />
        </div>

        {productosFiltrados.length === 0 ? (
            <p className="estado">No hay productos que coincidan con "{busqueda}".</p>
        ) : (
            <div className="grilla">
            {/* Pintamos cada producto directamente aquí (sin props) */}
            {productosFiltrados.map((producto) => (
                <article key={producto.id} className="tarjeta">
                <div className="tarjeta__imagen">
                    <img src={producto.imagen} alt={producto.titulo} loading="lazy" />
                </div>
                <span className="tarjeta__categoria">{producto.categoria}</span>
                <h3 className="tarjeta__titulo">{producto.titulo}</h3>
                <p className="tarjeta__precio">{formatearPrecio(producto.precio)}</p>

                {/* Acción de Zustand: agregar al carrito global */}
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

export default ProductosFetch;

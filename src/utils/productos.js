// Convierte los portátiles de DummyJSON al formato del catálogo y del carrito.
export function normalizarPortatiles(productos) {
    return productos
        .filter((producto) => producto.category === 'laptops')
        .map((producto) => ({
            id: `dj-${producto.id}`,
            titulo: producto.title,
            precio: producto.price,
            imagen: producto.thumbnail,
            categoria: 'Portátiles',
        }));
}

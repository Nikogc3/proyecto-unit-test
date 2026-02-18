export const agregarProducto = (carrito, producto) => {
    const existe = carrito.find(item => item.id === producto.id);
    if (existe) {
        return carrito.map(item =>
            item.id === producto.id 
            ? { ...item, cantidad: item.cantidad + 1 } 
            : item
        );
    }
    return [...carrito, { ...producto, cantidad: 1 }];
};

export const decrementarProducto = (carrito, id) => {
    return carrito.map(item => {
        if (item.id === id) {
            return { ...item, cantidad: item.cantidad - 1 };
        }
        return item;
    }).filter(item => item.cantidad > 0);
};
    

export const calcularSubtotal = (carrito) => 
    carrito.reduce((acc, item) => acc + (item.precio * item.cantidad), 0);

export const actualizarCantidad = (carrito, id, cambio) => {
    return carrito.map(item => {
        if (item.id === id) {
            const nuevaCantidad = Math.max(1, item.cantidad + cambio);
            return { ...item, cantidad: nuevaCantidad };
        }
        return item;
    });
};
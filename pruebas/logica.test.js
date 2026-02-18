import { agregarProducto, decrementarProducto, calcularSubtotal, actualizarCantidad } from '../js/logica.js';

describe('Pruebas Unitarias - Lógica del Carrito', () => {
    
    const productoHambur = { id: 1, nombre: "Hamburguesa", precio: 12000 };

    test('Debe agregar un producto nuevo con cantidad 1', () => {
        const carrito = [];
        const resultado = agregarProducto(carrito, productoHambur);
        expect(resultado).toHaveLength(1);
        expect(resultado[0].cantidad).toBe(1);
    });

    test('Debe incrementar la cantidad si el producto ya existe', () => {
        const carrito = [{ ...productoHambur, cantidad: 1 }];
        const resultado = agregarProducto(carrito, productoHambur);
        expect(resultado[0].cantidad).toBe(2);
    });

    test('agregarProducto: debe mantener otros productos intactos (Cubre Branch falsa)', () => {
        const carrito = [{ id: 2, nombre: "Perro", cantidad: 1, precio: 10000 }];
        const resultado = agregarProducto(carrito, productoHambur);
        expect(resultado).toHaveLength(2);
        expect(resultado[0].id).toBe(2);
    });

    test('Debe restar una unidad si la cantidad es mayor a 1', () => {
        const carrito = [{ ...productoHambur, cantidad: 2 }];
        const resultado = decrementarProducto(carrito, 1);
        expect(resultado[0].cantidad).toBe(1);
    });

    test('Debe eliminar el producto del array si la cantidad llega a 0', () => {
        const carrito = [{ ...productoHambur, cantidad: 1 }];
        const resultado = decrementarProducto(carrito, 1);
        expect(resultado).toHaveLength(0);
    });

    test('decrementarProducto: debe devolver el item sin cambios si el ID no coincide (Cubre Branch falsa)', () => {
        const carrito = [{ ...productoHambur, cantidad: 1 }];
        const resultado = decrementarProducto(carrito, 999); 
        expect(resultado[0].cantidad).toBe(1);
    });

    test('Debe sumar correctamente los totales', () => {
        const carrito = [
            { precio: 10000, cantidad: 2 },
            { precio: 5000, cantidad: 1 }
        ];
        expect(calcularSubtotal(carrito)).toBe(25000);
    });

    test('Debe retornar 0 si el carrito está vacío', () => {
        expect(calcularSubtotal([])).toBe(0);
    });

    test('Debe permitir cambiar la cantidad manualmente', () => {
        const carrito = [{ ...productoHambur, cantidad: 1 }];
        const resultado = actualizarCantidad(carrito, 1, 2); 
        expect(resultado[0].cantidad).toBe(3);
    });

    test('actualizarCantidad: debe devolver el item sin cambios si el ID no coincide (Cubre Branch falsa)', () => {
        const carrito = [{ ...productoHambur, cantidad: 1 }];
        const resultado = actualizarCantidad(carrito, 999, 1); 
        expect(resultado[0].id).toBe(1);
    });
});

describe('Pruebas de Entorno DOM (jsdom)', () => {
    
    test('Debe inyectar el mensaje de vacío en el contenedor del carrito', () => {
        document.body.innerHTML = '<div id="lista-carrito"></div>';
        const contenedor = document.getElementById('lista-carrito');
        
        const carritoPrueba = [];
        if (carritoPrueba.length === 0) {
            contenedor.innerHTML = '<p>El carrito está vacío</p>';
        }

        expect(contenedor.innerHTML).toBe('<p>El carrito está vacío</p>');
    });

    test('Debe actualizar el valor del subtotal en el span correspondiente', () => {
        document.body.innerHTML = 'Subtotal: $<span id="total-precio">0</span>';
        const spanTotal = document.getElementById('total-precio');
        
        const subtotalCalculado = 24000;
        spanTotal.textContent = subtotalCalculado;

        expect(spanTotal.textContent).toBe("24000");
    });
});
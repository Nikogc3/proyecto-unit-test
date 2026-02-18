import { agregarProducto, decrementarProducto, calcularSubtotal } from './logica.js';

const productos = [
    { id: 1, nombre: "Hamburguesa Clasica", precio: 12000, imagen: "assets/Hamburguesa.jpg", categoria: "Comida" },
    { id: 2, nombre: "Perro Clasico", precio: 12000, imagen: "assets/Perro.jpg", categoria: "Comida" },
    { id: 3, nombre: "Salchipapa Personal", precio: 15000, imagen: "assets/Salchipapa1.jpg", categoria: "Comida" },
    { id: 4, nombre: "Salchipapa Especial", precio: 20000, imagen: "assets/Salchipapa2.jpg", categoria: "Comida" },
    { id: 5, nombre: "Coca-Cola", precio: 10000, imagen: "assets/Cocacola.jpg", categoria: "Bebida" },
    { id: 6, nombre: "Pepsi", precio: 6000, imagen: "assets/Pepsi.jpg", categoria: "Bebida" }
];

let carrito = JSON.parse(localStorage.getItem('carrito')) || [];

const contenedorCatalogo = document.getElementById('catalogo');
const contenedorCarrito = document.getElementById('lista-carrito');
const totalPrecioElemento = document.getElementById('total-precio');
const botonVaciar = document.getElementById('vaciar-carrito');

const renderizarCatalogo = () => {
    contenedorCatalogo.innerHTML = productos.map(prod => `
        <div class="carta">
            <img src="${prod.imagen}" alt="${prod.nombre}">
            <h3>${prod.nombre}</h3>
            <p class="precio">$${prod.precio}</p>
            <button class="boton-agregar" data-id="${prod.id}">Agregar al carrito</button>
        </div>
    `).join('');
};

const renderizarCarrito = () => {
    if (carrito.length === 0) {
        contenedorCarrito.innerHTML = '<p>El carrito está vacío</p>';
    } else {
        contenedorCarrito.innerHTML = carrito.map(item => `
            <div class="item-carrito">
                <span>${item.nombre} (x${item.cantidad})</span>
                <span>$${item.precio * item.cantidad}</span>
                <button class="boton-eliminar" data-id="${item.id}">➖</button>
            </div>
        `).join('');
    }
    
    totalPrecioElemento.textContent = calcularSubtotal(carrito);
    
    localStorage.setItem('carrito', JSON.stringify(carrito));
};

contenedorCatalogo.addEventListener('click', (e) => {
    if (e.target.classList.contains('boton-agregar')) {
        const id = parseInt(e.target.dataset.id);
        const producto = productos.find(p => p.id === id);
        carrito = agregarProducto(carrito, producto);
        renderizarCarrito();
    }
});

contenedorCarrito.addEventListener('click', (e) => {
    if (e.target.classList.contains('boton-eliminar')) {
        const id = parseInt(e.target.dataset.id);
        carrito = decrementarProducto(carrito, id);
        renderizarCarrito();
    }
});

botonVaciar.addEventListener('click', () => {
    carrito = [];
    renderizarCarrito();
});

document.addEventListener('DOMContentLoaded', () => {
    renderizarCatalogo();
    renderizarCarrito();
});
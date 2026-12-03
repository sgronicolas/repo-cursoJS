import {
  guardarCarrito,
  obtenerCarrito,
  vaciarCarritoStorage,
} from "./storage.js";
import { actualizarContador, mostrarMensaje, reproducirSonido } from "./ui.js";

export const agregarAlCarrito = (producto) => {
  const carrito = obtenerCarrito();
  const productoExistente = carrito.find((item) => item.id === producto.id);

  if (productoExistente) {
    productoExistente.cantidad += 1;
  } else {
    carrito.push({
      id: producto.id,
      nombre: producto.nombre,
      precio: producto.precio,
      img: producto.img,
      categoria: producto.categoria,
      cantidad: 1,
    });
  }

  guardarCarrito(carrito);
  actualizarContador(carrito);
  reproducirSonido("https://assets-bucket.deadlock-api.com/assets-api-res/sounds/ui/ui_shop_autobuy_01.mp3");
  mostrarMensaje("¡Ítem agregado al carrito!");
};

export const sumarProducto = (id) => {
  const carrito = obtenerCarrito();
  const producto = carrito.find((item) => item.id === id);

  if (producto) {
    producto.cantidad += 1;
    guardarCarrito(carrito);
    actualizarContador(carrito);
  }
};

export const restarProducto = (id) => {
  const carrito = obtenerCarrito();
  const indice = carrito.findIndex((item) => item.id === id);

  if (indice !== -1) {
    if (carrito[indice].cantidad > 1) {
      carrito[indice].cantidad -= 1;
    } else {
      carrito.splice(indice, 1);
    }
    guardarCarrito(carrito);
    actualizarContador(carrito);
  }
};

export const eliminarProducto = (indice) => {
  const carrito = obtenerCarrito();
  carrito.splice(indice, 1);

  guardarCarrito(carrito);
  actualizarContador(carrito);
  mostrarMensaje("Producto eliminado del carrito", "info");
};

export const vaciarCarrito = () => {
  vaciarCarritoStorage();
  actualizarContador([]);
  mostrarMensaje("Carrito vaciado", "info");
};

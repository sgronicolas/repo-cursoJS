import {
  eliminarProducto,
  restarProducto,
  sumarProducto,
  vaciarCarrito,
} from "./funcionesCarrito.js";
import { obtenerCarrito, vaciarCarritoStorage } from "./storage.js";
import { actualizarContador, reproducirSonido } from "./ui.js";

const obtenerClaseCategoria = (categoria) => {
  if (categoria === "Gun") return "categoria-gun";
  if (categoria === "Vitality") return "categoria-vitality";
  return "categoria-spirit";
};

const renderizarCarrito = () => {
  const carrito = obtenerCarrito();
  actualizarContador(carrito);

  const contenedor = document.getElementById("contenedor-carrito");
  const divAcciones = document.getElementById("acciones-carrito");
  const resumen = document.getElementById("resumen-carrito");

  contenedor.innerHTML = "";
  divAcciones.innerHTML = "";
  resumen.innerHTML = "";

  if (!carrito.length) {
    const mensaje = document.createElement("p");
    mensaje.classList.add("mensaje-carrito-vacio");
    mensaje.textContent = "Tu carrito está vacío";
    contenedor.appendChild(mensaje);
    return;
  }

  let totalAlmas = 0;
  let totalItems = 0;

  carrito.forEach((producto, index) => {
    const cantidadActual = producto.cantidad || 1;
    const subtotal = producto.precio * cantidadActual;
    totalAlmas += subtotal;
    totalItems += cantidadActual;

    const tarjeta = document.createElement("article");
    tarjeta.classList.add("card");

    const img = document.createElement("img");
    img.src = producto.img;
    img.alt = producto.nombre;

    const titulo = document.createElement("h3");
    titulo.textContent = producto.nombre;

    const categoria = document.createElement("span");
    categoria.classList.add("categoria", obtenerClaseCategoria(producto.categoria));
    categoria.textContent = producto.categoria || "Item";

    const precio = document.createElement("p");
    precio.classList.add("precio-almas");
    precio.textContent = `§ ${producto.precio.toLocaleString()} Almas`;

    const controlesCantidad = document.createElement("div");
    controlesCantidad.classList.add("controles-cantidad");

    const btnRestar = document.createElement("button");
    btnRestar.classList.add("btn", "btn-cantidad");
    btnRestar.textContent = "-";
    btnRestar.addEventListener("click", () => {
      restarProducto(producto.id);
      renderizarCarrito();
    });

    const textoCantidad = document.createElement("span");
    textoCantidad.textContent = `Cantidad: ${cantidadActual}`;

    const btnSumar = document.createElement("button");
    btnSumar.classList.add("btn", "btn-cantidad");
    btnSumar.textContent = "+";
    btnSumar.addEventListener("click", () => {
      sumarProducto(producto.id);
      renderizarCarrito();
    });

    controlesCantidad.appendChild(btnRestar);
    controlesCantidad.appendChild(textoCantidad);
    controlesCantidad.appendChild(btnSumar);

    const textoSubtotal = document.createElement("p");
    textoSubtotal.textContent = `Subtotal: § ${subtotal.toLocaleString()} Almas`;

    const btnEliminar = document.createElement("button");
    btnEliminar.classList.add("btn", "btn-eliminar-carrito");
    btnEliminar.textContent = "Eliminar producto";

    btnEliminar.addEventListener("click", () => {
      eliminarProducto(index);
      renderizarCarrito();
    });

    tarjeta.appendChild(img);
    tarjeta.appendChild(titulo);
    tarjeta.appendChild(categoria);
    tarjeta.appendChild(precio);
    tarjeta.appendChild(controlesCantidad);
    tarjeta.appendChild(textoSubtotal);
    tarjeta.appendChild(btnEliminar);

    contenedor.appendChild(tarjeta);
  });

  const tituloResumen = document.createElement("h2");
  tituloResumen.classList.add("text-secondary");
  tituloResumen.textContent = "Resumen de compra";

  const detalleItems = document.createElement("p");
  detalleItems.textContent = `Total de ítems: ${totalItems}`;

  const detalleTotal = document.createElement("p");
  detalleTotal.classList.add("precio-almas");
  detalleTotal.textContent = `Total a pagar: § ${totalAlmas.toLocaleString()} Almas`;

  resumen.appendChild(tituloResumen);
  resumen.appendChild(detalleItems);
  resumen.appendChild(detalleTotal);

  const btnFinalizar = document.createElement("button");
  btnFinalizar.classList.add("btn", "bg-secondary", "text-dark");
  btnFinalizar.textContent = "Finalizar compra";

  btnFinalizar.addEventListener("click", () => {
    reproducirSonido("https://assets-bucket.deadlock-api.com/assets-api-res/sounds/ui/shop_activate.mp3");
    vaciarCarritoStorage();
    actualizarContador([]);
    renderizarCarrito();

    if (window.Swal) {
      Swal.fire({
        title: "¡Compra realizada!",
        text: `Invertiste § ${totalAlmas.toLocaleString()} Almas en tu equipamiento.`,
        icon: "success",
        background: "#1a1f2c",
        color: "#fff7fb",
        confirmButtonColor: "#a3e635",
      });
    } else {
      alert(`¡Compra realizada! Total: § ${totalAlmas.toLocaleString()} Almas`);
    }
  });

  const btnVaciar = document.createElement("button");
  btnVaciar.classList.add("btn", "btn-vaciar-carrito");
  btnVaciar.textContent = "Vaciar carrito";

  btnVaciar.addEventListener("click", () => {
    vaciarCarrito();
    renderizarCarrito();
  });

  divAcciones.appendChild(btnFinalizar);
  divAcciones.appendChild(btnVaciar);
};

document.addEventListener("DOMContentLoaded", () => {
  renderizarCarrito();
});

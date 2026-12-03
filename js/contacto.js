import { obtenerCarrito } from "./storage.js";
import { actualizarContador, mostrarMensaje } from "./ui.js";

document.addEventListener("DOMContentLoaded", () => {
  const carrito = obtenerCarrito();
  actualizarContador(carrito);

  const formulario = document.querySelector(".form-contacto");

  if (formulario) {
    formulario.addEventListener("submit", (event) => {
      const nombre = document.getElementById("nombre").value.trim();
      const email = document.getElementById("email").value.trim();
      const mensaje = document.getElementById("mensaje").value.trim();

      if (!nombre || !email || !mensaje) {
        event.preventDefault();
        mostrarMensaje("Por favor completá todos los campos.", "error");
        return;
      }

      if (!email.includes("@") || !email.includes(".")) {
        event.preventDefault();
        mostrarMensaje("Por favor ingresá un correo electrónico válido.", "error");
      }
    });
  }
});

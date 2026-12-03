export const actualizarContador = (carrito) => {
  const contador = document.getElementById("contador-carrito");
  if (contador) {
    let total = 0;
    carrito.forEach((producto) => {
      total += producto.cantidad || 1;
    });
    contador.textContent = total > 0 ? total : "";
  }
};

export const reproducirSonido = (url) => {
  const audio = new Audio(url);
  audio.volume = 0.2;
  audio.play().catch(() => {});
};

export const mostrarMensaje = (texto, icono = "success") => {
  if (window.Swal) {
    Swal.fire({
      text: texto,
      icon: icono,
      toast: true,
      position: "bottom-end",
      showConfirmButton: false,
      timer: 2000,
      background: "#1a1f2c",
      color: "#fff7fb",
    });
  } else {
    alert(texto);
  }
};

import { obtenerCarrito } from "./storage.js";
import { actualizarContador } from "./ui.js";
import { agregarAlCarrito } from "./funcionesCarrito.js";

const API_URL = "https://api.deadlock-api.com/v1/assets/items?language=spanish";

const ITEMS_SELECCIONADOS = [
  "upgrade_toxic_bullets",
  "upgrade_slowing_bullets",
  "upgrade_chain_lightning",
  "upgrade_ricochet",
  "upgrade_unstoppable",
  "upgrade_rocket_booster",
  "upgrade_phantom_strike",
  "upgrade_magic_carpet",
  "upgrade_ability_refresher",
  "upgrade_targeted_silence",
];

const obtenerCategoria = (slot) => {
  if (slot === "weapon") return "Gun";
  if (slot === "vitality") return "Vitality";
  return "Spirit";
};

const obtenerClaseCategoria = (slot) => {
  if (slot === "weapon") return "categoria-gun";
  if (slot === "vitality") return "categoria-vitality";
  return "categoria-spirit";
};

const limpiarDescripcion = (htmlTexto) => {
  if (!htmlTexto) return "";
  const textoConEspacios = htmlTexto.replace(/<br\s*\/?>/gi, " ");
  const temp = document.createElement("div");
  temp.innerHTML = textoConEspacios;
  return temp.textContent || "";
};

const renderizarProductos = () => {
  const contenedor = document.getElementById("contenedor-tarjetas");

  fetch(API_URL)
    .then((response) => response.json())
    .then((data) => {
      const itemsFiltrados = data.filter(
        (item) => ITEMS_SELECCIONADOS.includes(item.class_name) && item.shopable
      );

      itemsFiltrados.forEach((item) => {
        const producto = {
          id: String(item.id),
          nombre: item.name,
          precio: item.cost,
          img: item.shop_image,
          categoria: obtenerCategoria(item.item_slot_type),
          claseCategoria: obtenerClaseCategoria(item.item_slot_type),
          descripcion: limpiarDescripcion(
            item.description ? item.description.desc : ""
          ),
        };

        const tarjeta = document.createElement("article");
        tarjeta.classList.add("card");

        const img = document.createElement("img");
        img.src = producto.img;
        img.alt = producto.nombre;

        const titulo = document.createElement("h3");
        titulo.textContent = producto.nombre;

        const categoria = document.createElement("span");
        categoria.classList.add("categoria", producto.claseCategoria);
        categoria.textContent = producto.categoria;

        const precio = document.createElement("p");
        precio.classList.add("precio-almas");
        precio.textContent = `§ ${producto.precio.toLocaleString()} Almas`;

        const descripcion = document.createElement("p");
        descripcion.textContent = producto.descripcion;

        const boton = document.createElement("button");
        boton.classList.add("btn", "bg-secondary", "text-dark");
        boton.textContent = "Agregar al carrito";

        boton.addEventListener("click", () => {
          agregarAlCarrito(producto);
        });

        tarjeta.appendChild(img);
        tarjeta.appendChild(titulo);
        tarjeta.appendChild(categoria);
        tarjeta.appendChild(precio);
        tarjeta.appendChild(descripcion);
        tarjeta.appendChild(boton);

        contenedor.appendChild(tarjeta);
      });
    })
    .catch((error) => {
      console.log(error);
      const mensajeError = document.createElement("p");
      mensajeError.textContent = "No se pudieron cargar los ítems de la API.";
      contenedor.appendChild(mensajeError);
    });
};

document.addEventListener("DOMContentLoaded", () => {
  const carrito = obtenerCarrito();
  actualizarContador(carrito);
  renderizarProductos();
});

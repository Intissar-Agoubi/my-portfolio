const botonMenu = document.getElementById("boton-menu");
const menu = document.getElementById("menu");
const enlaces = document.querySelectorAll(".menu a");

function cambiarMenu() {
  const abierto = menu.classList.toggle("abierto");
  botonMenu.setAttribute("aria-expanded", abierto);
}

function cerrarMenu() {
  menu.classList.remove("abierto");
  botonMenu.setAttribute("aria-expanded", false);
}

botonMenu.addEventListener("click", cambiarMenu);

enlaces.forEach(enlace => {
  enlace.addEventListener("click", cerrarMenu);
});
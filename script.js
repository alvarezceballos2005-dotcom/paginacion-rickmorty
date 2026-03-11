const baseUrl = "https://rickandmortyapi.com/api/character";

const container = document.getElementById("characters");
const loader = document.getElementById("loader");
const pageInfo = document.getElementById("pageInfo");

let paginaActual = 1;
let totalPaginas = 1;

let nombreBusqueda = "";
let estadoBusqueda = "";

async function obtenerPersonajes() {
  try {
    loader.classList.remove("hidden");
    container.innerHTML = "";

    const limit = document.getElementById("limit").value;

    let url = `${baseUrl}?page=${paginaActual}`;

    if (nombreBusqueda) url += `&name=${nombreBusqueda}`;
    if (estadoBusqueda) url += `&status=${estadoBusqueda}`;

    const response = await fetch(url);
    const data = await response.json();

    totalPaginas = data.info.pages;

    renderizarPersonajes(data.results, limit);
    actualizarIndicador();
  } catch (error) {
    container.innerHTML = "<h2>No se encontraron personajes 😢</h2>";
  } finally {
    loader.classList.add("hidden");
  }
}

function renderizarPersonajes(personajes, limite) {
  container.innerHTML = "";

  personajes.slice(0, limite).forEach((character) => {
    const card = document.createElement("div");
    card.classList.add("card");

    const statusClass = character.status.toLowerCase();

    card.innerHTML = `

<img src="${character.image}">

<div class="card-content">

<h3>${character.name}</h3>

<p class="${statusClass}">
${character.status}
</p>

<p>${character.species}</p>

<p><small>${character.location.name}</small></p>

</div>

`;

    container.appendChild(card);
  });
}
function buscar() {
  nombreBusqueda = document.getElementById("search").value;
  estadoBusqueda = document.getElementById("status").value;

  paginaActual = 1;

  obtenerPersonajes();
}

function actualizarIndicador() {
  pageInfo.textContent = `Página ${paginaActual} de ${totalPaginas}`;
}

function paginaAnterior() {
  if (paginaActual > 1) {
    paginaActual--;
    obtenerPersonajes();
  }
}

function paginaSiguiente() {
  if (paginaActual < totalPaginas) {
    paginaActual++;
    obtenerPersonajes();
  }
}

function primeraPagina() {
  paginaActual = 1;
  obtenerPersonajes();
}

function ultimaPagina() {
  paginaActual = totalPaginas;
  obtenerPersonajes();
}

function saltarPaginas(num) {
  let nuevaPagina = paginaActual + num;

  if (nuevaPagina >= 1 && nuevaPagina <= totalPaginas) {
    paginaActual = nuevaPagina;
    obtenerPersonajes();
  }
}

obtenerPersonajes();

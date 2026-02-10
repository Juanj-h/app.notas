const tituloInput = document.getElementById("titulo");
const contenidoInput = document.getElementById("contenido");
const botonAgregar = document.getElementById("agregar");
const contenedorNotas = document.getElementById("notas");

botonAgregar.addEventListener("click", () => {
  const titulo = tituloInput.value.trim();
  const contenido = contenidoInput.value.trim();

  if (titulo === "" || contenido === "") {
    alert("Completa todos los campos");
    return;
  }

  const nota = document.createElement("div");
  nota.classList.add("nota");

  nota.innerHTML = `
    <h3>${titulo}</h3>
    <p>${contenido}</p>
    <div class="acciones">
      <span class="estrella">⭐</span>
      <span class="eliminar">🗑️</span>
    </div>
  `;

  // Marcar como importante
  nota.querySelector(".estrella").addEventListener("click", () => {
    nota.classList.toggle("importante");
  });

  // Eliminar nota
  nota.querySelector(".eliminar").addEventListener("click", () => {
    nota.remove();
  });

  contenedorNotas.appendChild(nota);

  tituloInput.value = "";
  contenidoInput.value = "";
});

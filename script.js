const datos = [
  "Mercurio", 
  "Venus", 
  "Tierra", 
  "Marte", 
  "Júpiter", 
  "Saturno", 
  "Urano", 
  "Neptuno", 
  "Plutón"
];

const input = document.getElementById("busqueda");
const boton = document.getElementById("buscarBtn");
const resultados = document.getElementById("resultados");

boton.addEventListener("click", () => {
  const texto = input.value.toLowerCase();
  resultados.innerHTML = "";

  const filtrados = datos.filter(item => item.toLowerCase().includes(texto));

  if (filtrados.length === 0) {
    resultados.innerHTML = "<li>No se encontraron resultados 😕</li>";
  } else {
    filtrados.forEach(item => {
      const li = document.createElement("li");
      li.textContent = item;
      resultados.appendChild(li);
    });
  }
});

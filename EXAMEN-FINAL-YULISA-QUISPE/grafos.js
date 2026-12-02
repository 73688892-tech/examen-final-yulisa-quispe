// Yulisa Quispe Quispe
// Curso: Estructuras Discretas I - Examen Final
// Ejercicio 1: Grafos - Red de conexiones

// El grafo es un objeto: cada clave es un distrito
// y su valor es un arreglo con los distritos vecinos (lista de adyacencia)
const grafo = {
  "La Molina": ["Ate", "San Borja", "Surco"],
  "Ate": ["La Molina", "Santa Anita", "San Luis"],
  "Santa Anita": ["Ate", "San Luis", "El Agustino"],
  "San Luis": ["Ate", "Santa Anita", "San Borja", "La Victoria"],
  "San Borja": ["La Molina", "San Luis", "Surco", "Surquillo"],
  "Surco": ["La Molina", "San Borja", "Barranco", "Chorrillos"],
  "Surquillo": ["San Borja", "Miraflores", "Barranco"],
  "Miraflores": ["Surquillo", "San Isidro", "Barranco"],
  "Barranco": ["Surco", "Surquillo", "Miraflores", "Chorrillos"],
  "Chorrillos": ["Surco", "Barranco"]
};

// Muestra todo el grafo: cada distrito con sus vecinos
function mostrarGrafo(grafo) {
  for (let distrito in grafo) {
    let vecinos = grafo[distrito];
    console.log('"' + distrito + '": ["' + vecinos.join('", "') + '"]');
  }
}

// Muestra los vecinos de un distrito
// Si el distrito no existe en el mapa, retorna un mensaje
function obtenerVecinos(grafo, distrito) {
  if (grafo[distrito] === undefined) {
    return "El distrito " + distrito + " no existe en el mapa";
  }
  return grafo[distrito];
}

// ---------- BLOQUE DE PRUEBAS ----------
console.log("=== EJERCICIO 1: GRAFO DE DISTRITOS ===");

console.log("Prueba 1: mostrar el grafo completo");
mostrarGrafo(grafo);

console.log("Prueba 2: vecinos de Miraflores");
console.log(obtenerVecinos(grafo, "Miraflores"));

console.log("Prueba 3: vecinos de Chorrillos");
console.log(obtenerVecinos(grafo, "Chorrillos"));

console.log("Prueba 4: distrito que no existe (Callao)");
console.log(obtenerVecinos(grafo, "Callao"));
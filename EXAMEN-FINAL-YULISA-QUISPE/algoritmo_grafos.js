// Yulisa Quispe Quispe
// Curso: Estructuras Discretas I - Examen Final
// Ejercicio 2: Algoritmo BFS (búsqueda en anchura)

// Misma estructura del Ejercicio 1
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

function buscarRutaMinimaBFS(grafo, origen, destino) {
  // Si el origen no existe en el mapa, mostramos un mensaje
  if (grafo[origen] === undefined) {
    console.log("El distrito de partida " + origen + " no existe en el mapa");
    return null;
  }

  // La cola guarda RUTAS (arreglos de distritos), no solo distritos
  // Empieza con la ruta que solo tiene el origen
  let cola = [[origen]];
  // visitados: distritos que ya revisamos para no repetirlos
  let visitados = [origen];

  while (cola.length > 0) {
    // shift() desencola: saca la primera ruta de la cola
    let ruta = cola.shift();
    // el distrito actual es el último de la ruta
    let actual = ruta[ruta.length - 1];

    // Si llegamos al destino, esta es la ruta más corta
    if (actual === destino) {
      console.log("Ruta más corta de " + origen + " a " + destino + ": " + ruta.join(" -> "));
      console.log("Cantidad mínima de tramos: " + (ruta.length - 1));
      return ruta;
    }

    // Algunos distritos (como San Isidro) solo aparecen como vecinos
    // y no tienen lista propia; en ese caso usamos un arreglo vacío
    let vecinos = grafo[actual];
    if (vecinos === undefined) {
      vecinos = [];
    }

    // Revisamos cada vecino del distrito actual
    for (let i = 0; i < vecinos.length; i++) {
      let vecino = vecinos[i];
      if (!visitados.includes(vecino)) {
        visitados.push(vecino);          // lo marcamos como visitado
        let nuevaRuta = ruta.concat([vecino]); // ruta anterior + el vecino
        cola.push(nuevaRuta);            // push encola la nueva ruta
      }
    }
  }

  // Si la cola se vacía y no llegamos al destino, no hay ruta
  console.log("No existe ruta de " + origen + " a " + destino);
  return null;
}

// ---------- BLOQUE DE PRUEBAS ----------
console.log("=== EJERCICIO 2: BFS RUTA MINIMA ===");

console.log("Prueba 1: La Molina a Chorrillos");
buscarRutaMinimaBFS(grafo, "La Molina", "Chorrillos");

console.log("Prueba 2: Ate a Miraflores");
buscarRutaMinimaBFS(grafo, "Ate", "Miraflores");

console.log("Prueba 3: Santa Anita a Barranco");
buscarRutaMinimaBFS(grafo, "Santa Anita", "Barranco");

console.log("Prueba 4: mismo distrito (Surco a Surco)");
buscarRutaMinimaBFS(grafo, "Surco", "Surco");

console.log("Prueba 5: origen que no existe (Callao a Surco)");
buscarRutaMinimaBFS(grafo, "Callao", "Surco");

console.log("Prueba 6: destino que no existe (Surco a Callao)");
buscarRutaMinimaBFS(grafo, "Surco", "Callao");
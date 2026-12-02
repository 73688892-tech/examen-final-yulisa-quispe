// Yulisa Quispe Quispe
// Curso: Estructuras Discretas I - Examen Final
// Ejercicio 3: Búsqueda Lineal

// Arreglo sin ningún orden particular
const inventario = [
  { id: 304, nombre: "Teclado mecánico", stock: 12 },
  { id: 118, nombre: "Mouse inalámbrico", stock: 25 },
  { id: 512, nombre: "Monitor 24 pulgadas", stock: 7 },
  { id: 209, nombre: "Cable HDMI", stock: 40 },
  { id: 450, nombre: "Webcam HD", stock: 15 }
];

function buscarProductoLineal(lista, idBuscado) {
  let iteraciones = 0;

  // Recorremos el arreglo desde la posición 0 hasta el final
  for (let i = 0; i < lista.length; i++) {
    iteraciones++; // contamos cada vuelta del bucle

    // Comparamos el id del producto actual con el id buscado
    if (lista[i].id === idBuscado) {
      console.log("Producto encontrado");
      console.log("ID: " + lista[i].id);
      console.log("Nombre: " + lista[i].nombre);
      console.log("Stock: " + lista[i].stock);
      console.log("Índice en el arreglo: " + i);
      console.log("Total de iteraciones: " + iteraciones);
      return i;
    }
  }

  // Si el bucle termina, el producto no estaba en el arreglo
  console.log("El producto con id " + idBuscado + " no existe en el inventario");
  console.log("Total de iteraciones: " + iteraciones);
  return -1;
}

// ---------- BLOQUE DE PRUEBAS ----------
console.log("=== EJERCICIO 3: BUSQUEDA LINEAL ===");

console.log("Prueba 1: id 304 (primer elemento)");
buscarProductoLineal(inventario, 304);

console.log("Prueba 2: id 209 (elemento del medio)");
buscarProductoLineal(inventario, 209);

console.log("Prueba 3: id 450 (último elemento)");
buscarProductoLineal(inventario, 450);

console.log("Prueba 4: id 999 (no existe)");
buscarProductoLineal(inventario, 999);
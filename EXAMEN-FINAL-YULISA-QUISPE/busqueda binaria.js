// Yulisa Quispe Quispe
// Curso: Estructuras Discretas I - Examen Final
// Ejercicio 4: Búsqueda Binaria

// Arreglo ordenado de menor a mayor por codigo
const ordenesServicio = [
  { codigo: 2010, servicio: "Mantenimiento preventivo", costo: 120 },
  { codigo: 2024, servicio: "Cambio de batería", costo: 180 },
  { codigo: 2039, servicio: "Diagnóstico general", costo: 90 },
  { codigo: 2055, servicio: "Alineación y balanceo", costo: 150 },
  { codigo: 2071, servicio: "Revisión de frenos", costo: 210 },
  { codigo: 2088, servicio: "Limpieza de inyectores", costo: 240 },
  { codigo: 2104, servicio: "Cambio de aceite", costo: 160 }
];

function buscarOrdenBinaria(ordenesOrdenadas, codigoBuscado) {
  let inicio = 0;                            // primera posición del rango
  let fin = ordenesOrdenadas.length - 1;     // última posición del rango
  let saltos = 0;

  // Mientras el rango tenga al menos un elemento
  while (inicio <= fin) {
    saltos++; // contamos cada salto al medio
    // Calculamos la posición del medio (redondeada hacia abajo)
    let medio = Math.floor((inicio + fin) / 2);

    if (ordenesOrdenadas[medio].codigo === codigoBuscado) {
      // Lo encontramos en el medio
      console.log("Orden encontrada");
      console.log("Código: " + ordenesOrdenadas[medio].codigo);
      console.log("Servicio: " + ordenesOrdenadas[medio].servicio);
      console.log("Costo: " + ordenesOrdenadas[medio].costo);
      console.log("Índice en el arreglo: " + medio);
      console.log("Total de saltos: " + saltos);
      return medio;
    } else if (ordenesOrdenadas[medio].codigo < codigoBuscado) {
      // El código del medio es menor: buscamos en la mitad derecha
      inicio = medio + 1;
    } else {
      // El código del medio es mayor: buscamos en la mitad izquierda
      fin = medio - 1;
    }
  }

  // Si el rango se acaba, el código no estaba en el arreglo
  console.log("La orden con código " + codigoBuscado + " no existe");
  console.log("Total de saltos: " + saltos);
  return -1;
}

// ---------- BLOQUE DE PRUEBAS ----------
console.log("=== EJERCICIO 4: BUSQUEDA BINARIA ===");

console.log("Prueba 1: código 2055 (justo en el medio)");
buscarOrdenBinaria(ordenesServicio, 2055);

console.log("Prueba 2: código 2010 (primer elemento)");
buscarOrdenBinaria(ordenesServicio, 2010);

console.log("Prueba 3: código 2104 (último elemento)");
buscarOrdenBinaria(ordenesServicio, 2104);

console.log("Prueba 4: código 2088");
buscarOrdenBinaria(ordenesServicio, 2088);

console.log("Prueba 5: código 2000 (no existe)");
buscarOrdenBinaria(ordenesServicio, 2000);
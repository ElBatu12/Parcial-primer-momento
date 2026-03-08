
function pedirNota(materia) {
  let entrada = "";
  let nota = NaN;

  while (isNaN(nota) || nota < 0 || nota > 100 || entrada.trim() === "") {
    entrada = prompt(" Calificación de " + materia + " (0 - 100):");

    if (entrada === null) {
      alert("Debes ingresar una calificación para continuar.");
      continue;
    }

    nota = Number(entrada);

    if (entrada.trim() === "" || isNaN(nota) || nota < 0 || nota > 100) {
      alert(" Nota inválida. Solo se aceptan números entre 0 y 100.");
    }
  }

  return nota;
}

function calcularPromedio(nota1, nota2, nota3) {
  return (nota1 + nota2 + nota3) / 3;
}

function tieneFracasoCritico(nota1, nota2, nota3) {
  return nota1 < 50 || nota2 < 50 || nota3 < 50;
}

function verificarAprobacion(promedio, nota1, nota2, nota3) {
  const promedioSuficiente = promedio >= 70;
  const sinFracaso = !tieneFracasoCritico(nota1, nota2, nota3);
  return promedioSuficiente && sinFracaso;
}

function ganaOrdenDeMerlin(nota1, nota2, nota3) {
  return nota1 === 100 && nota2 === 100 && nota3 === 100;
}

function calificarAprendiz() {
  let nombre = "";

  while (nombre.trim() === "") {
    nombre = prompt(" Ingrese el nombre del aprendiz:");
    if (nombre === null || nombre.trim() === "") {
      alert("El nombre no puede estar vacío.");
      nombre = "";
    }
  }

  const notaPociones       = pedirNota("Pociones");
  const notaEncantamientos = pedirNota("Encantamientos");
  const notaDefensa        = pedirNota("Defensa");

  const promedio    = calcularPromedio(notaPociones, notaEncantamientos, notaDefensa);
  const aprobado    = verificarAprobacion(promedio, notaPociones, notaEncantamientos, notaDefensa);
  const ordenMerlin = ganaOrdenDeMerlin(notaPociones, notaEncantamientos, notaDefensa);

  console.log("─────────────────────────────────────");
  console.log(" Aprendiz: " + nombre);
  console.log("  Pociones:        " + notaPociones);
  console.log("  Encantamientos:  " + notaEncantamientos);
  console.log("  Defensa:         " + notaDefensa);
  console.log("  Promedio:        " + promedio.toFixed(2));

  if (ordenMerlin) {
    console.log("   ¡ORDEN DE MERLÍN! Puntuación perfecta.");
  } else if (aprobado) {
    console.log("   Estado: APROBADO");
  } else {
    console.log("   Estado: REPROBADO");
    if (tieneFracasoCritico(notaPociones, notaEncantamientos, notaDefensa)) {
      console.log("   Motivo: Fracaso crítico en una materia (nota < 50)");
    } else {
      console.log("   Motivo: Promedio inferior a 70");
    }
  }

  return {
    nombre: nombre,
    aprobado: aprobado,
    ordenMerlin: ordenMerlin
  };
}

function mostrarResumenGrupo(listaAprendices) {
  let aprobados  = 0;
  let reprobados = 0;
  const menciones = [];

  for (let i = 0; i < listaAprendices.length; i++) {
    const aprendiz = listaAprendices[i];

    if (aprendiz.aprobado || aprendiz.ordenMerlin) {
      aprobados++;
    } else {
      reprobados++;
    }

    if (aprendiz.ordenMerlin) {
      menciones.push(aprendiz.nombre);
    }
  }

  console.log("═════════════════════════════════════════");
  console.log("        RESUMEN FINAL DEL GRUPO        ");
  console.log("═════════════════════════════════════════");
  console.log("Total evaluados: " + listaAprendices.length);
  console.log(" Aprobados:    " + aprobados);
  console.log(" Reprobados:   " + reprobados);

  if (menciones.length > 0) {
    console.log("─────────────────────────────────────────");
    console.log(" Orden de Merlín:");
    for (let j = 0; j < menciones.length; j++) {
      console.log("    " + menciones[j]);
    }
  } else {
    console.log(" Nadie obtuvo la Orden de Merlín.");
  }

  console.log("═════════════════════════════════════════");
}

// ── Función principal ──
function iniciarAcademia() {
  alert(" Bienvenido a la Academia de Magia.\nAbre la consola (F12) para ver los resultados.");

  const listaAprendices = [];
  let continuar = true;

  while (continuar) {
    const resultado = calificarAprendiz();
    listaAprendices.push(resultado);
    continuar = confirm("¿Deseas calificar a otro aprendiz?");
  }

  mostrarResumenGrupo(listaAprendices);
  alert(" Evaluación finalizada. Revisa la consola (F12).");
}

iniciarAcademia();

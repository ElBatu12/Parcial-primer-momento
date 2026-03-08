function pedirNumeroValido(mensaje) {
  let entrada = "";
  let numero = NaN;

  while (isNaN(numero) || numero <= 0 || entrada.trim() === "") {
    entrada = prompt(mensaje);

    if (entrada === null) {
      alert("Debes ingresar un valor para continuar.");
      continue;
    }

    numero = Number(entrada);

    if (entrada.trim() === "" || isNaN(numero) || numero <= 0) {
      alert(" Valor inválido. No se permiten letras, espacios vacíos ni números negativos o cero.");
    }
  }

  return numero;
}

function calcularInteres(mes) {
  if (mes <= 6) {
    return 0.05;
  } else {
    return 0.08; //
  }
}

function calcularCuota(cuotaBase, mes) {
  const tasaInteres = calcularInteres(mes);
  return cuotaBase + (cuotaBase * tasaInteres);
}

function mostrarCronograma(monto, meses) {
  const cuotaBase = monto / meses;
  let totalIntereses = 0;
  let totalAPagar = 0;

  console.log("═══════════════════════════════════════════");
  console.log("    CRONOGRAMA DE PAGOS - GOTA A GOTA   ");
  console.log("═══════════════════════════════════════════");
  console.log("Monto prestado: $" + monto.toFixed(2));
  console.log("Plazo: " + meses + " meses");
  console.log("Cuota base (sin interés): $" + cuotaBase.toFixed(2));
  console.log("───────────────────────────────────────────");

  for (let mes = 1; mes <= meses; mes++) {
    const valorCuota = calcularCuota(cuotaBase, mes);
    const interesCuota = valorCuota - cuotaBase;

    totalIntereses += interesCuota;
    totalAPagar += valorCuota;

    console.log(
      "Mes " + mes + ": $" + valorCuota.toFixed(2) +
      "  (interés: " + (calcularInteres(mes) * 100) + "%)"
    );
  }

  return { totalIntereses: totalIntereses, totalAPagar: totalAPagar };
}
function mostrarResumen(monto, totales) {
  console.log("═══════════════════════════════════════════");
  console.log("             RESUMEN FINAL              ");
  console.log("═══════════════════════════════════════════");
  console.log(" Dinero prestado:    $" + monto.toFixed(2));
  console.log(" Total intereses:    $" + totales.totalIntereses.toFixed(2));
  console.log(" Gran total a pagar: $" + totales.totalAPagar.toFixed(2));
  console.log("═══════════════════════════════════════════");
}

// ── Función principal ──
function iniciarPrestamo() {
  alert("Bienvenido al sistema 'Gota a Gota'.\nAbre la consola (F12) para ver el cronograma.");

  const monto = pedirNumeroValido(" Ingrese el monto del préstamo:");
  const meses = Math.floor(pedirNumeroValido(" Ingrese la cantidad de meses:"));

  const totales = mostrarCronograma(monto, meses);
  mostrarResumen(monto, totales);

  alert("✅ Cronograma generado. Revisa la consola (F12).");
}

iniciarPrestamo();

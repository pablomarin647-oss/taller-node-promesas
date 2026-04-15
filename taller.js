// =========================
// EJERCICIO 1 – NÓMINA
// =========================
function procesarNomina(empleados) {
  return new Promise((resolve) => {
    let empleadosProcesados = [];
    let empleadosError = [];
    let totalNomina = 0;

    empleados.forEach(emp => {
      if (emp.salarioBase <= 0) {
        empleadosError.push(emp);
        return;
      }

      let valorHora = emp.salarioBase / 240;
      let pagoHorasExtra = valorHora * 1.5 * emp.horasExtra;
      let salarioBruto = emp.salarioBase + pagoHorasExtra;
      let salud = salarioBruto * 0.04;
      let salarioNeto = salarioBruto - salud;

      totalNomina += salarioNeto;

      empleadosProcesados.push({ ...emp, salarioNeto });
    });

    resolve({ empleadosProcesados, empleadosError, totalNomina });
  });
}


// =========================
// EJERCICIO 2 – FACTURAS
// =========================
function procesarFacturas(facturas) {
  return new Promise((resolve) => {
    let facturasOK = [];
    let facturasError = [];
    let totalFacturado = 0;

    facturas.forEach(f => {
      if (!f.productos || f.productos.length === 0) {
        facturasError.push(f);
        return;
      }

      let subtotal = f.productos.reduce((a, p) => a + p.precio * p.cantidad, 0);
      let iva = subtotal * 0.19;
      let total = subtotal + iva;

      totalFacturado += total;

      facturasOK.push({ ...f, subtotal, iva, total });
    });

    resolve({ facturasOK, facturasError, totalFacturado });
  });
}


// =========================
// EJERCICIO 3 – NOTAS
// =========================
function procesarEstudiantes(estudiantes) {
  return new Promise((resolve) => {
    let listaProcesada = [];
    let aprobados = 0;
    let reprobados = 0;

    estudiantes.forEach(e => {
      if (!e.notas || e.notas.length === 0) {
        reprobados++;
        return;
      }

      let promedio = e.notas.reduce((a, b) => a + b, 0) / e.notas.length;
      let aprobado = promedio >= 3;

      aprobado ? aprobados++ : reprobados++;

      listaProcesada.push({ ...e, promedio, aprobado });
    });

    resolve({
      listaProcesada,
      totalAprobados: aprobados,
      totalReprobados: reprobados
    });
  });
}


// =========================
// EJERCICIO 4 – CARRITO
// =========================
function procesarCarritos(carritos) {
  return new Promise((resolve) => {
    let ventasOK = [];
    let ventasError = [];
    let totalVentas = 0;

    carritos.forEach(c => {
      if (!c.productos || c.productos.length === 0) {
        ventasError.push(c);
        return;
      }

      let subtotal = c.productos.reduce((a, p) => a + p.precio * p.cantidad, 0);

      let envio = c.ciudad === "Medellín" ? 10000 : 20000;
      let descuento = subtotal > 100000 ? subtotal * 0.05 : 0;

      let total = subtotal + envio - descuento;

      totalVentas += total;

      ventasOK.push({ ...c, subtotal, envio, descuento, total });
    });

    resolve({ ventasOK, ventasError, totalVentas });
  });
}


// =========================
// EJERCICIO 5 – INVENTARIO
// =========================
function procesarInventario(productos) {
  return new Promise((resolve) => {
    let listaReposicion = [];
    let costoTotal = 0;

    productos.forEach(p => {
      if (p.stockActual < p.stockMinimo) {
        let cantidad = p.stockMinimo - p.stockActual;
        let costo = cantidad * p.precio;

        costoTotal += costo;

        listaReposicion.push({ ...p, cantidad, costo });
      }
    });

    resolve({ listaReposicion, costoTotalReposicion: costoTotal });
  });
}


// =========================
// EJERCICIO 6 – PRÉSTAMOS
// =========================
function procesarPrestamos(prestamos) {
  return new Promise((resolve) => {
    let prestamosOK = [];
    let prestamosError = [];
    let totalPrestado = 0;

    prestamos.forEach(p => {
      if (p.monto <= 0) {
        prestamosError.push(p);
        return;
      }

      let interesTotal = p.monto * p.tasa * p.plazo;
      let cuotaMensual = (p.monto + interesTotal) / p.plazo;

      totalPrestado += p.monto;

      prestamosOK.push({ ...p, interesTotal, cuotaMensual });
    });

    resolve({ prestamosOK, prestamosError, totalPrestado });
  });
}


// =========================
// EJERCICIO 7 – VENTAS
// =========================
function procesarVentas(ventas) {
  return new Promise((resolve) => {
    let resumen = {};
    let vendedorTop = "";
    let max = 0;

    ventas.forEach(v => {
      resumen[v.vendedor] = (resumen[v.vendedor] || 0) + v.monto;

      if (resumen[v.vendedor] > max) {
        max = resumen[v.vendedor];
        vendedorTop = v.vendedor;
      }
    });

    resolve({ resumen, vendedorTop });
  });
}


// =========================
// EJERCICIO 8 – ENERGÍA
// =========================
function procesarEnergia(usuarios) {
  return new Promise((resolve) => {
    let listaFacturas = [];
    let totalRecaudado = 0;

    usuarios.forEach(u => {
      if (u.consumo <= 0) return;

      let costo = u.consumo * u.tarifa;
      let subsidio = u.consumo < 150 ? costo * 0.1 : 0;

      let total = costo - subsidio;

      totalRecaudado += total;

      listaFacturas.push({ ...u, total });
    });

    resolve({ listaFacturas, totalRecaudado });
  });
}


// =========================
// EJERCICIO 9 – HOTEL
// =========================
function procesarReservas(reservas) {
  return new Promise((resolve) => {
    let reservasProcesadas = [];
    let ingresosTotales = 0;

    reservas.forEach(r => {
      if (r.noches <= 0) return;

      let subtotal = r.noches * r.precioNoche;
      let impuesto = subtotal * 0.1;
      let descuento = r.noches > 5 ? subtotal * 0.15 : 0;

      let total = subtotal + impuesto - descuento;

      ingresosTotales += total;

      reservasProcesadas.push({ ...r, total });
    });

    resolve({ reservasProcesadas, ingresosTotales });
  });
}


// =========================
// EJERCICIO 10 – PROYECTOS
// =========================
function procesarProyectos(proyectos) {
  return new Promise((resolve) => {
    let proyectosEnRiesgo = [];
    let totalPorcentaje = 0;

    proyectos.forEach(p => {
      let gastoTotal = p.gastos.reduce((a, b) => a + b, 0);
      let porcentaje = (gastoTotal / p.presupuesto) * 100;

      totalPorcentaje += porcentaje;

      if (gastoTotal > p.presupuesto) {
        proyectosEnRiesgo.push({ ...p, estado: "Excedido" });
      }
    });

    resolve({
      proyectosEnRiesgo,
      porcentajeEjecucionGeneral: totalPorcentaje / proyectos.length
    });
  });
}


// =========================
// PRUEBA RÁPIDA (EJEMPLO)
// =========================
procesarNomina([
  { id: 1, nombre: "Ana", salarioBase: 2000000, horasExtra: 10 }
]).then(console.log);
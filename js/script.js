document.addEventListener("DOMContentLoaded", function () {
    const formCalor = document.getElementById("form-calor");
    const formCombinaciones = document.getElementById("form-combinaciones");

    if (formCalor) {
        formCalor.addEventListener("submit", function (event) {
            event.preventDefault();
            procesarEnfriamiento();
        });
    }

    if (formCombinaciones) {
        formCombinaciones.addEventListener("submit", function (event) {
            event.preventDefault();
            procesarCombinaciones();
        });
    }
});

function procesarEnfriamiento() {
    const t0 = parseFloat(document.getElementById("t0").value);
    const ts = parseFloat(document.getElementById("ts").value);
    const k = parseFloat(document.getElementById("k").value);
    const t = parseFloat(document.getElementById("t").value);

    const contenedor = document.getElementById("wrapper-resultado-calor");

    if (!Number.isFinite(t0) || !Number.isFinite(ts) || !Number.isFinite(k) || !Number.isFinite(t)) {
        renderizarMensaje(contenedor, "Completa todos los campos con valores numéricos válidos.", false);
        return;
    }

    if (k < 0 || t < 0) {
        renderizarMensaje(contenedor, "La constante (k) y el tiempo (t) no pueden ser negativos.", false);
        return;
    }

    const temperaturaFinal = ts + (t0 - ts) * Math.exp(-k * t);
    const resultadoFinal = Math.round(temperaturaFinal);

    const htmlResultado = `
        <strong>Resultado obtenido:</strong><br>
        La temperatura estimada del objeto después de <strong>${t}</strong> horas en un entorno de
        <strong>${ts}°C</strong> es de <strong>${resultadoFinal}°C</strong>.
    `;

    renderizarMensaje(contenedor, htmlResultado, true);
}

function calcularFactorialIterativo(num) {
    if (!Number.isInteger(num) || num < 0) {
        return null;
    }

    let acumulador = 1n;
    for (let i = 2n; i <= BigInt(num); i++) {
        acumulador *= i;
    }

    return acumulador;
}

function obtenerCombinatoria(n, r) {
    const factorialN = calcularFactorialIterativo(n);
    const factorialR = calcularFactorialIterativo(r);
    const factorialNR = calcularFactorialIterativo(n - r);

    if (factorialN === null || factorialR === null || factorialNR === null) {
        return null;
    }

    return factorialN / (factorialR * factorialNR);
}

function procesarCombinaciones() {
    const n1 = parseInt(document.getElementById("n1").value, 10);
    const r1 = parseInt(document.getElementById("r1").value, 10);
    const n2 = parseInt(document.getElementById("n2").value, 10);
    const r2 = parseInt(document.getElementById("r2").value, 10);

    const contenedor = document.getElementById("wrapper-resultado-comb");

    if (![n1, r1, n2, r2].every(Number.isInteger)) {
        renderizarMensaje(contenedor, "Ingresa valores enteros válidos en ambos grupos.", false);
        return;
    }

    if (n1 < 0 || r1 < 0 || n2 < 0 || r2 < 0) {
        renderizarMensaje(contenedor, "Los valores no pueden ser negativos.", false);
        return;
    }

    if (r1 > n1) {
        renderizarMensaje(
            contenedor,
            `En el Grupo 1, la selección (${r1}) no puede ser mayor que el total de elementos (${n1}).`,
            false
        );
        return;
    }

    if (r2 > n2) {
        renderizarMensaje(
            contenedor,
            `En el Grupo 2, la selección (${r2}) no puede ser mayor que el total de elementos (${n2}).`,
            false
        );
        return;
    }

    const combinacionesG1 = obtenerCombinatoria(n1, r1);
    const combinacionesG2 = obtenerCombinatoria(n2, r2);

    if (combinacionesG1 === null || combinacionesG2 === null) {
        renderizarMensaje(contenedor, "No fue posible realizar el cálculo con los valores ingresados.", false);
        return;
    }

    const combinacionesTotales = combinacionesG1 * combinacionesG2;

    const htmlResultado = `
        <strong>Resultado del sorteo:</strong><br>
        C(${n1}, ${r1}) = ${combinacionesG1.toLocaleString("es-ES")}<br>
        C(${n2}, ${r2}) = ${combinacionesG2.toLocaleString("es-ES")}<br>
        <strong>Total de combinaciones posibles:</strong> ${combinacionesTotales.toLocaleString("es-ES")}
    `;

    renderizarMensaje(contenedor, htmlResultado, true);
}

function renderizarMensaje(elementoDOM, mensajeHTML, esOperacionExitosa) {
    elementoDOM.innerHTML = mensajeHTML;
    elementoDOM.classList.remove("hidden", "result-success", "result-error");

    if (esOperacionExitosa) {
        elementoDOM.classList.add("result-success");
    } else {
        elementoDOM.classList.add("result-error");
    }
}
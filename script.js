// Estado de la calculadora
var acumulado = null;//primer numero ya capturado (numero) o null
var signo = null;//operador pendiente (+ - * /) o null
var entrada = "";//digitos que se estan escribiendo
var reemplazar = false;//true cuando se muestra un resultado: el siguiente digito inicia numero nuevo
var enError = false;//true cuando se muestra "Error"
var entradaCalculada = false;//true cuando entrada viene de un factorial: el siguiente digito la reemplaza

var MAX_DIGITOS = 15;//largo maximo de lo que se escribe
var MAX_FACTORIAL = 170;//170! es el mayor factorial finito en JavaScript

// Muestra un texto en la pantalla (si hay pagina)
function mostrar(texto) {
  if (typeof document !== "undefined") {
    document.getElementById("resultado").value = texto;
  }
}

// Redondea para evitar 0.1+0.2=0.30000000000000004; devuelve null si no es finito
function formatear(numero) {
  if (typeof numero !== "number" || !isFinite(numero)) {
    return null;
  }
  if (Math.floor(numero) === numero && Math.abs(numero) < 1e15) {//enteros de hasta 15 digitos: exactos
    return String(numero);
  }
  return String(Number(numero.toPrecision(12)));
}

// Operacion binaria; devuelve null si no se puede (division entre cero o resultado no finito)
function calcular(a, operador, b) {
  var total;
  if (operador === "+") {
    total = a + b;
  } else if (operador === "-") {
    total = a - b;
  } else if (operador === "*") {
    total = a * b;
  } else if (operador === "/") {
    if (b === 0) {
      return null;
    }
    total = a / b;
  } else {
    return null;
  }
  return isFinite(total) ? total : null;
}

// Factorial; devuelve null si n no es entero entre 0 y MAX_FACTORIAL
function factorial(n) {
  if (typeof n !== "number" || !isFinite(n) || n < 0 || n !== Math.floor(n) || n > MAX_FACTORIAL) {
    return null;
  }
  var total = 1;
  for (var i = 2; i <= n; i++) {
    total = total * i;
  }
  return total;
}

function mostrarError() {
  acumulado = null;
  signo = null;
  entrada = "";
  reemplazar = false;
  entradaCalculada = false;
  enError = true;
  mostrar("Error");
}

function numeroNuevo(digito) {//captura los numeros
  if (enError) {
    borrarC();
  }
  if (reemplazar) {//despues de un resultado se empieza un numero nuevo
    acumulado = null;
    entrada = "";
    reemplazar = false;
  }
  if (entradaCalculada) {//el factorial mostrado se reemplaza, no se le agregan digitos
    entrada = "";
    entradaCalculada = false;
  }
  if (entrada.replace("-", "").length >= MAX_DIGITOS) {
    return;
  }
  entrada = (entrada === "0") ? String(digito) : entrada + digito;//evita ceros a la izquierda
  mostrar(entrada);
}

function punto() {//agrega el punto decimal
  if (enError) {
    borrarC();
  }
  if (reemplazar) {//despues de un resultado se empieza un numero nuevo
    acumulado = null;
    entrada = "";
    reemplazar = false;
  }
  if (entradaCalculada) {//el factorial mostrado se reemplaza
    entrada = "";
    entradaCalculada = false;
  }
  if (entrada.indexOf(".") >= 0 || entrada.indexOf("e") >= 0) {//solo un punto por numero
    return;
  }
  if (entrada.replace("-", "").length >= MAX_DIGITOS) {
    return;
  }
  entrada = (entrada === "" || entrada === "-") ? entrada + "0." : entrada + ".";
  mostrar(entrada);
}

function operacion(tipoSigno) {//analiza que operacion se va a realizar
  if (enError) {
    return;
  }
  if (tipoSigno === "!") {
    aplicarFactorial();
    return;
  }
  if (entrada !== "") {
    var actual = parseFloat(entrada);
    if (signo !== null && acumulado !== null) {//encadena: resuelve lo pendiente
      var parcial = calcular(acumulado, signo, actual);
      if (parcial === null) {
        mostrarError();
        return;
      }
      acumulado = parcial;
    } else {
      acumulado = actual;
    }
    entrada = "";
    entradaCalculada = false;
  } else if (acumulado === null) {
    return;//no hay primer numero
  }
  reemplazar = false;
  signo = tipoSigno;
  mostrar(tipoSigno);
}

function aplicarFactorial() {
  if (entrada !== "") {//factorial del numero que se esta escribiendo
    var f = factorial(parseFloat(entrada));
    if (f === null) {
      mostrarError();
      return;
    }
    entrada = formatear(f);
    entradaCalculada = true;
    mostrar(entrada);
  } else if (signo === null && acumulado !== null) {//factorial del ultimo resultado
    var g = factorial(acumulado);
    if (g === null) {
      mostrarError();
      return;
    }
    acumulado = g;
    reemplazar = true;
    mostrar(formatear(g));
  }
}

function resultados() {//realiza la operacion y muestra el resultado
  if (enError || signo === null || acumulado === null || entrada === "") {
    return;
  }
  var total = calcular(acumulado, signo, parseFloat(entrada));
  if (total === null) {
    mostrarError();
    return;
  }
  acumulado = total;
  entrada = "";
  signo = null;
  reemplazar = true;
  mostrar(formatear(total));
}

function borrarC() {//se resetean todas las variables
  acumulado = null;
  signo = null;
  entrada = "";
  reemplazar = false;
  enError = false;
  entradaCalculada = false;
  mostrar("");
}

function retroceso() {//borra el ultimo caracter
  if (enError) {
    borrarC();
    return;
  }
  if (entrada === "" && signo !== null) {//se quita el operador y se vuelve al primer numero
    signo = null;
    entrada = formatear(acumulado);
    acumulado = null;
    mostrar(entrada);
    return;
  } else if (entrada === "" && acumulado !== null) {//se edita el ultimo resultado
    entrada = formatear(acumulado);
    acumulado = null;
    reemplazar = false;
  }
  entradaCalculada = false;
  if (entrada.indexOf("e") >= 0) {//notacion cientifica: no se puede recortar un caracter sin cambiar el valor
    entrada = "";
  } else {
    entrada = entrada.slice(0, -1);
  }
  if (entrada === "-") {
    entrada = "";
  }
  mostrar(entrada === "" && signo !== null ? signo : entrada);
}

// Para el chequeo en Node
if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    calcular: calcular, factorial: factorial, formatear: formatear,
    numeroNuevo: numeroNuevo, punto: punto, operacion: operacion, resultados: resultados,
    borrarC: borrarC, retroceso: retroceso,
    pantalla: function () { return enError ? "Error" : (entrada !== "" ? entrada : (signo !== null ? signo : (acumulado !== null ? formatear(acumulado) : ""))); }
  };
}

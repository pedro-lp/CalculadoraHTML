// Chequeo minimo de la logica: node pruebas.js
var assert = require("assert");
var c = require("./script.js");

function teclas(secuencia) {//ej: "12+3=" ; ! es factorial, C limpia, < retroceso
  c.borrarC();
  secuencia.split("").forEach(function (t) {
    if (t >= "0" && t <= "9") c.numeroNuevo(Number(t));
    else if (t === "=") c.resultados();
    else if (t === "C") c.borrarC();
    else if (t === "<") c.retroceso();
    else if (t === ".") c.punto();
    else c.operacion(t);
  });
  return c.pantalla();
}

// Division entre cero
assert.strictEqual(teclas("5/0="), "Error");
assert.strictEqual(teclas("0/0="), "Error");
assert.strictEqual(teclas("5/0=7"), "7");//se recupera despues del error
// Factorial
assert.strictEqual(teclas("5!"), "120");
assert.strictEqual(teclas("0!"), "1");
assert.strictEqual(c.factorial(-3), null);
assert.strictEqual(c.factorial(2.5), null);
assert.strictEqual(c.factorial(171), null);
assert.strictEqual(teclas("5/2=!"), "Error");//factorial de decimal
assert.strictEqual(teclas("5-9=!"), "Error");//factorial de negativo
// Retroceso
assert.strictEqual(teclas("123<"), "12");
assert.strictEqual(teclas("1<<"), "");
assert.strictEqual(teclas("12+<"), "12");//quita el operador sin borrar el numero
assert.strictEqual(teclas("12+<3+4="), "127");
assert.strictEqual(teclas("12+34<="), "15");
assert.strictEqual(teclas("12+3=<"), "1");//edita el resultado
// Encadenamiento
assert.strictEqual(teclas("1+2+3="), "6");
assert.strictEqual(teclas("2*3+4="), "10");
assert.strictEqual(teclas("1+2=+3="), "6");//seguir con el resultado
assert.strictEqual(teclas("1+2=5"), "5");//digito nuevo despues de resultado
assert.strictEqual(teclas("5+-"), "-");//cambiar operador
assert.strictEqual(teclas("+"), "");//operador sin numero
// Formato y numeros
assert.strictEqual(c.formatear(0.1 + 0.2), "0.3");
assert.strictEqual(teclas("007"), "7");
assert.strictEqual(teclas("1/3="), "0.333333333333");
assert.strictEqual(teclas("5-9="), "-4");
// Factorial escrito y digito siguiente
assert.strictEqual(teclas("5!3"), "3");//el digito reemplaza al factorial
assert.strictEqual(teclas("2+5!3="), "5");
assert.strictEqual(teclas("5!+1="), "121");
assert.strictEqual(teclas("170!<"), "");//notacion cientifica no se recorta
assert.strictEqual(teclas("1/3=<"), "0.33333333333");
// Retroceso hasta vaciar el segundo numero muestra el operador pendiente
assert.strictEqual(teclas("12+3<"), "+");
// Punto decimal
assert.strictEqual(teclas("0.5"), "0.5");
assert.strictEqual(teclas("12.75"), "12.75");
assert.strictEqual(teclas("1.2.3"), "1.23");//no se permiten dos puntos
assert.strictEqual(teclas("1..5"), "1.5");
assert.strictEqual(teclas("1.5+2.25="), "3.75");
assert.strictEqual(teclas("1.5+2.3.4="), "3.74");//segundo numero tambien limitado
assert.strictEqual(teclas("."), "0.");//punto al inicio
assert.strictEqual(teclas("5+."), "0.");//punto despues de operador
assert.strictEqual(teclas("5+.5="), "5.5");
assert.strictEqual(teclas("1+2=.5"), "0.5");//punto despues de resultado
assert.strictEqual(teclas("1+2=.5+1="), "1.5");
assert.strictEqual(teclas("5!.5"), "0.5");//punto despues de factorial
assert.strictEqual(teclas("5/0=."), "0.");//se recupera despues del error
assert.strictEqual(teclas("1.5<"), "1.");//retroceso borra el digito
assert.strictEqual(teclas("1.5<<"), "1");//retroceso borra el punto
assert.strictEqual(teclas("1.5<<."), "1.");//se puede reponer el punto
assert.strictEqual(teclas("1.<2"), "12");
assert.strictEqual(teclas("1.5<<.2"), "1.2");
assert.strictEqual(teclas("5/2=<"), "2.");//edita resultado decimal
assert.strictEqual(teclas("5/2=<<."), "2.");
assert.strictEqual(teclas("0.1+0.2="), "0.3");
console.log("Todas las pruebas pasaron");

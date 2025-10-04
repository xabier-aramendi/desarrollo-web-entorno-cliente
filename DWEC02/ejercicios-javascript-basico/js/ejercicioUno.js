// EJERCICIO 1
// Programa que pide dos números y un operador (puede ser +, -, * o /) y realice la operación correspondiente. 
// El resultado se muestra en Aler. 

let a = parseFloat(prompt("Escribe un número"));
let b = parseFloat(prompt("Escribe otro número"));

let operacion = prompt("Escribe + - / o *");

let resultado;

switch (operacion) {
  case '+':
    resultado = a + b;
    break;
  case '-':
    resultado = a - b;
    break;
  case '*':
    resultado = a * b;
    break;
  case '/':
    if (b !== 0) {
      resultado = a / b;
    } else {
      resultado = 'Error: División por cero';
    }
    break;
  default:
    resultado = 'Operación no válida';
}

alert('El resultado es: ' + resultado);

let a = parseInt(100*Math.random());
console.log(a);

b = parseFloat(prompt("Introduce un número del 0 al 100"));

while (b !== a) {
    // Solicita al usuario que introduzca un número
    b = parseInt(prompt("Adivina el número entre 1 y 100:"));

    // Comprueba si la adivinanza es correcta, mayor o menor
    if (b === a) {
        alert(`¡Felicidades! Has adivinado el número.`);
    } else if (b > a) {
        alert(`El número ingresado es mayor.`);
    } else if (b < a) {
        alert(`El número ingresado es menor.`);
    }
}

console.log(`Número secreto: ${numeroSecreto}`);
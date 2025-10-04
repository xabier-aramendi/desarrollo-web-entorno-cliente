// Solicitar al usuario ingresar un número máximo y dos divisores
const numeroMaximo = parseInt(prompt("Ingresa el número máximo:"));
const divisor1 = parseInt(prompt("Ingresa el primer divisor:"));
const divisor2 = parseInt(prompt("Ingresa el segundo divisor:"));

// Validar entradas
if (isNaN(numeroMaximo) || isNaN(divisor1) || isNaN(divisor2)) {
    console.log("Por favor, ingresa números válidos.");
} else {
    console.log(`--- FizzBuzz desde 1 hasta 100 ---`);

    // Bucle desde 1 hasta numeroMaximo
    for (let i = 1; i <= numeroMaximo; i++) {
        // Usamos variables locales para control de flujo
        let divisiblePorDivisor1 = (i % divisor1 === 0);
        let divisiblePorDivisor2 = (i % divisor2 === 0);

        // Condiciones
        if (divisiblePorDivisor1 && divisiblePorDivisor2) {
            console.log("FizzBuzz");
        } else if (divisiblePorDivisor1) {
            console.log("Fizz");
        } else if (divisiblePorDivisor2) {
            console.log("Buzz");
        } else {
            console.log(i);
        }
    }
}
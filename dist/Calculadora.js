"use strict";
class Calculadora {
    sumar(a, b) {
        return a + b;
    }
    restar(a, b) {
        return a - b;
    }
    multiplicar(a, b) {
        return a * b;
    }
    dividir(a, b) {
        if (b === 0) {
            return "Error: no se puede dividir entre cero.";
        }
        return a / b;
    }
    calcular(operacion, a, b) {
        switch (operacion) {
            case "sumar":
                return this.sumar(a, b);
            case "restar":
                return this.restar(a, b);
            case "multiplicar":
                return this.multiplicar(a, b);
            case "dividir":
                return this.dividir(a, b);
            default:
                return "Operación no válida.";
        }
    }
}
const calc = new Calculadora();
console.log(calc.calcular("sumar", 10, 5));
console.log(calc.calcular("dividir", 8, 0));

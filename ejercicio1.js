const prompt = require("prompt-sync")();
/*
// 1. Variables y Tipos de Datos
let nombre = "Alexandra"
let edad = 24;
let esEstudiante = true;

let sinValor;
let valorNulo = null;

console.log("nombre: ", nombre);
console.log("edad: ", edad);
console.log("Es Estudiante: ", esEstudiante);
console.log("sin valor: ", sinValor);
console.log("Valor Nulo: ", valorNulo);

// 2.1 Ingreso de Datos por Teclado
let anioNacimiento = Number(prompt("Ingresa tu año de nacimiento: "));
let edad2 = 2026 - anioNacimiento;

console.log("Tu edad es: ", edad2);

// 2.2 Suma
let numeroUno = Number(prompt("Ingresa el primer número: "));
let numeroDos = Number(prompt("Ingresa el segundo número: "));
let sumaEs = numeroUno + numeroDos;

console.log("La suma de los numeros es: ", sumaEs);


// 3.1 Condicional if
let edadUsuario = Number(prompt("Ingresa tu edad: "));
if (edad >= 18) {
    console.log("Puedes entrar");
} else {
    console.log("No puedes entrar");
}

// 3.2 Condicional
let tipoNumero = Number(prompt("Ingresa un número: "));
if (tipoNumero > 0){
    console.log("El número es positivo"); 
}else if(tipoNumero < 0){
    console.log("El número es negativo");
} else {
    console.log("Es cero");
}

// 4.1 Bucle ejercicio 1
let contarNumero = Number(prompt("Ingresa un número: "));
let contador = 1;

while ( contador <= contarNumero){
console.log(contador);
contador++;
}

// 4.2 Bucle ejercicio 2
let contraseniaIngresada = prompt("Ingresa contraseña: ");

while (contraseniaIngresada !== "1234"){
console.log("Contraseña Incorrecta");
contraseniaIngresada = prompt("Ingresa nuevamente la contraseña: ")
} 
console.log("Contraseña Correcta");

// 5. Bucle del 1 al 10
for( let i = 1; i <= 10; i ++){
    console.log(i);
};*/

// 5. Bucle tabla multiplicar
let numeroMult = prompt("Ingresa un número: ");


for( let i = 1; i <= 10; i ++){
    //console.log(numeroMult + "*" + i + "=" + (numeroMult * i));
    console.log(`${numeroMult} * ${i} = ${(numeroMult * i)}`);
}


//ejercicio 1: if simple

let edad = 20;
if (edad >= 18) {
    console.log("Es mayor de edad");
}

//ejercicio 2: if..else 

    let nota = 5;
if (nota >= 6) {
    console.log("Aprobado");
} else {
    console.log("Desaprobado");
}

//ejercicio 3: if anidado

let usuario = "admin";
let password = "1234";
if (usuario === "admin") {
    if (password === "1234") {
        console.log("Acceso concedido");
    } else {
        console.log("Acceso denegado");
    }
} else {
    console.log("Acceso denegado");
}

//ejercicio 4: operador ternario

let numero = 5;
let resultado = (numero % 2 === 0) ? "Par" : "Impar";
console.log(resultado);

//eejrcicio 5: switch case

let dia = 2;
switch (dia) {
    case 1:
        console.log("Lunes");
        break;
    case 2:
        console.log("Martes");
        break;
    case 3:
        console.log("Miércoles");
        break;
    default:
        console.log("Otro día");
}
   

//ejercicio 6: uso de booleanos para asignar un valor

let edadd = 16;
let esMayor = edad >= 18;
console.log(esMayor); // false
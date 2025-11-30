console.log("===== TAREA #1 – PARCIAL 2 – FUNDAMENTOS DE JAVASCRIPT =====");

/* ----------------------------------------------------------
   EJERCICIO 1: Salida por consola
----------------------------------------------------------- */
console.log("Ejercicio 1:");
console.log("Mi primer Hola mundo en JavaScript");


/* ----------------------------------------------------------
   EJERCICIO 2: Operadores aritméticos
----------------------------------------------------------- */
console.log("\nEjercicio 2:");

let numeroUno = 8;
let numeroDos = 12;

let suma = numeroUno + numeroDos;
let resta = numeroUno - numeroDos;
let multiplicacion = numeroUno * numeroDos;
let division = numeroUno / numeroDos;

console.log(`Suma: ${suma}`);
console.log(`Resta: ${resta}`);
console.log(`Multiplicación: ${multiplicacion}`);
console.log(`División: ${division}`);


/* ----------------------------------------------------------
   EJERCICIO 3: Operador ternario
----------------------------------------------------------- */
console.log("\nEjercicio 3:");

let nota = 7;
let resultado = nota >= 5 ? "Aprobado" : "Reprobado";

console.log(`Nota: ${nota} → ${resultado}`);


/* ----------------------------------------------------------
   EJERCICIO 4: Conversión con parseFloat
----------------------------------------------------------- */
console.log("\nEjercicio 4:");

let cadena = "500.60";
let numeroConvertido = parseFloat(cadena);
let total = numeroConvertido + 100;

console.log(`Resultado total: ${total}`);


/* ----------------------------------------------------------
   EJERCICIO 5: Conversión y typeof
----------------------------------------------------------- */
console.log("\nEjercicio 5:");

let edad = 25;

console.log("Antes:", typeof edad);

let edadString = edad.toString();

console.log("Después:", typeof edadString);


/* ----------------------------------------------------------
   EJERCICIO 6: Condicionales anidados
----------------------------------------------------------- */
console.log("\nEjercicio 6:");

let promedio = 7;
let edadAlumno = 19;

if (promedio > 6) {
  console.log("Aprobado");

  if (edadAlumno >= 18) {
    console.log("Es mayor de edad.");
  } else {
    console.log("Es menor de edad.");
  }

} else {
  console.log("Reprobado");

  if (edadAlumno >= 18) {
    console.log("Es mayor de edad.");
  } else {
    console.log("Es menor de edad.");
  }
}


/* ----------------------------------------------------------
   EJERCICIO 7: Switch – día de la semana
----------------------------------------------------------- */
console.log("\nEjercicio 7:");

let dia = 3; // Cambia este número para probar

switch (dia) {
  case 1: console.log("Lunes"); break;
  case 2: console.log("Martes"); break;
  case 3: console.log("Miércoles"); break;
  case 4: console.log("Jueves"); break;
  case 5: console.log("Viernes"); break;
  case 6: console.log("Sábado"); break;
  case 7: console.log("Domingo"); break;
  default: console.log("Error: número fuera de rango");
}


/* ----------------------------------------------------------
   EJERCICIO 8: Arreglos y .forEach()
----------------------------------------------------------- */
console.log("\nEjercicio 8:");

const numeros = [10, 20, 30, 40];
const personas = ["Ana", "Luis", "María", "Carlos"];

numeros.forEach((n) => {
  console.log(`Número del arreglo: ${n}`);
});

personas.forEach((p) => {
  console.log(`Persona: ${p}`);
});

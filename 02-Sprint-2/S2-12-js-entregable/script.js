//Escribe una función llamada 'calcularMedia' que tome un array de números como parámetro y calcule la media de los números. La función debe devolver la media. Imprime el resultado en consola.
function calcularMedia(numeros) {
  let suma = 0;
  for (let i = 0; i < numeros.length; i++) {
    suma = suma + numeros[i];
  }
  return suma / numeros.length;
}

console.log(calcularMedia([4, 6, 8]));

//Escribe un programa que calcule la suma de los números pares del 1 al 100 y la imprima en la consola.
let sumaNumeros = 0;

for (let i = 1; i <= 100; i++) {
  if (i % 2 === 0) {
    sumaNumeros += i;
    console.log('este es el número', i);
    console.log('esta es la suma', sumaNumeros);
  }
}

//Escribe una función que tome un string como parámetro y devuelva un nuevo string que sea la versión invertida del string original (si el parámetro es 'The Bridge', debe devolver 'egdirB ehT')
function invertir(texto) {
  let resultado = '';
  for (let i = texto.length - 1; i >= 0; i--) {
    resultado += texto[i];
  }
  return resultado;
}

console.log(invertir('The Bridge'));

function invertirStringmethod(str) {
  return str.split('').reverse().join('');
}

console.log(invertir('The Bridge'));

//Declara una variable de tipo string y cuenta cuantas veces aparece la letra "a" en el string.
const string = 'Es mucho mejor cuando callas que cuando cantAs';
letrasA = 0;
for (let i = 0; i < string.length; i++) {
  if (string[i] === 'a' || string[i] === 'A') {
    letrasA++;
  }
}
console.log(letrasA);

const string2 = 'Es mucho mejor cuando callas que cuando cantAs';
let letrasA2 = 0;

for (let i = 0; i < string.length; i++) {
  if (string2[i].toLowerCase() === 'a') {
    letrasA2++;
  }
}
console.log(letrasA2);

//Asigna a una variable con nombre "names" un array de al menos 5 nombres. Crea una función llamada "findLongestName" que encuentre y devuelva el nombre más largo del array.

const names = ['carlos', 'Javi', 'cristina', 'Soraya', 'Alberto'];

function findLongestName(lista) {
  let nombreLargo = '';

  for (let i = 0; i < lista.length; i++) {
    if (lista[i].length > nombreLargo.length) {
      nombreLargo = lista[i];
    }
  }

  return nombreLargo;
}

console.log(findLongestName(names));

// //Declara un array de 10 números y realiza lo siguiente:
// Añade un nuevo número al principio del array.
// Imprime por consola la longitud del array.
// Invierte el orden de los elementos en el array.

let numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
numeros.unshift(0);
console.log('Longitud del array', numeros.length);
numeros.reverse();
console.log('Orden invertido del array', numeros);

// Declara un array de 10 frutas y realiza lo siguiente:
// Ordena las frutas en orden alfabético.
// Crea un nuevo array que contenga solo las frutas que tengan exactamente 4 caracteres.
// Concatena todas las frutas en una sola cadena separadas por comas.

let frutas = [
  'manzana',
  'pera',
  'uva',
  'kiwi',
  'plátano',
  'mango',
  'cereza',
  'fresa',
  'limón',
  'naranja',
];
frutas.sort();
console.log('Frutas ordenadas alfabéticamente:', frutas);

let frutasCuatroCaracteres = [];
for (let i = 0; i < frutas.length; i++) {
  if (frutas[i].length === 4) {
    frutasCuatroCaracteres.push(frutas[i]);
  }
}

console.log('Frutas con exactamente 4 caracteres:', frutasCuatroCaracteres);

let frutasConcatenadas = frutas.join(', ');
console.log('Frutas concatenadas:', frutasConcatenadas);

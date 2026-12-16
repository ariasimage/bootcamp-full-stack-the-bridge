//Métodos de Objeto
const obj = {
  name: 'Carlos',
  edad: 30,
  profesion: 'dev',
};

console.log(Object.keys(obj));
console.log(Object.values(obj));
console.log(Object.values(obj)[0]);
console.log(Object.entries(obj));
console.log(Object.entries(obj)[0][1]);

//Métodos de Número
const text = '5';
const number = 5;

console.log(text);
console.log(typeof text);
console.log(typeof parseFloat(text));

console.log(isNaN(text));
console.log(number.toFixed(2));

//Métodos de String
const string = 'Hola soy Data';
console.log(string.length);

const string2 = 'soy una cadena en minúsculas';
console.log(string2.toUpperCase());

const string3 = 'SOY UNA CADENA EN MAYÚSCULAS';
console.log(string3.toLowerCase());

const string4 = ' Ejemplo de trim ';
const trim = document.getElementById('texto');

trim.innerHTML = string4.trim();
console.log(trim);

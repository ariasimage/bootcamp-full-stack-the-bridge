const arr = [1, 34, 56, 78, 98, 4, 2];
for (const element of arr) {
  console.log(element); // elementos
}

for (const i in arr) {
  console.log(i); // índices
}

for (const i in arr) {
  console.log(arr[i]); // se puede acceder a los elementos del array
}

arr.forEach((element, i) => {
  console.log(`Este es el índice ${i} y este es el elemento ${element}`);
});

for (let i = 0; i < arr.length; i++) {}

///////////////////////////////////////////

const frutas = ['kiwi', 'platano', 'pera', 'manzana', 'naranja'];

for (const fruta of frutas) {
  if (fruta.length <= 4) {
    console.log('Soy un bucle for of', fruta);
  }
}

frutas.forEach((fruta) => {
  if (fruta.length <= 4) {
    console.log('Soy un bucle forEavh', fruta);
  }
});

let arr = [234, 'texto', true, 98, false, 'texto2', 78];

for (let i = 0; i < arr.length; i++) {
  console.log('este es el índice ' + i + ': ' + arr[i]);
}

let textoNormal = 'hola';
let textoReverse = '';

console.log(textoNormal.length);

for (let i = textoNormal.length - 1; i >= 0; i--) {
  textoReverse += textoNormal[i];
}

console.log(textoReverse);

for (let elemento of arr) {
  console.log(elemento);
}

for (let elemento in arr) {
  console.log(elemento);
}

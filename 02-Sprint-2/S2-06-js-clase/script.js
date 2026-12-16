// Crea un array con al menos 5 elementos de diferentes tipos de datos (números, cadenas, booleanos, etc.).

let arr = [234, 'texto', true, 98, false, 'texto2'];

//Accede a diferentes elementos del array utilizando sus índices.

console.log(arr[0]);
console.log(arr[1]);
console.log(arr[7]);

console.log(arr);

//Modifica un elemento del array.

arr[2] = 'cambiado';
console.log(arr[2]);
console.log(arr);

// Añade un elemento al final del array.

arr.push(28);
console.log(arr);

//Elimina el primer elemento del array.

arr.shift();
console.log(arr);

//Muestra el contenido final del array en la consola.

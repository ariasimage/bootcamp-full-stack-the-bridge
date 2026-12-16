const arr = ['element1', 'casa', 56, true];
const nombres = ['Javi', 'Pedro', 'Miriam', 'Conchi'];
const numeros = [3, 5, 89, 76, 4];

arr.push('Carlos');
console.log(arr);

arr.pop();
console.log(arr);

arr.unshift('Data');
console.log(arr);

arr.shift();
console.log(arr);

arr.join(' | ');
console.log(arr.join(' | '));

arr.splice(1, 3);
console.log(arr);
console.log(arr.splice(1, 3));

arr.slice(1, 3);
console.log(arr);
console.log(arr.slice(1, 3));

const nuevoArr = arr.map((n) => n + '*');
console.log(nuevoArr);

const filtrados = nombres.filter((n) => n.length < 5);
console.log(filtrados);

const numerosReduce = numeros.reduce((acumulador, numeros) => {
  return acumulador + numeros;
});
console.log(numerosReduce);

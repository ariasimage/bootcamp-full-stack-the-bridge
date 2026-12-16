const persona = {
  nombre: 'Javitxu',
  edad: 46,
  ciudad: 'Madrid',
};

const { nombre, edad, ciudad } = persona;
console.log(nombre, edad, ciudad);

const numeros = [10, 34, 56, 38, 78];
const [numero1, numero2, ...rest] = numeros;
console.log(numero1, numero2);
console.log(rest);

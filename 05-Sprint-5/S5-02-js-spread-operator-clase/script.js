const persona = {
  nombre: 'Javitxu',
  edad: 46,
};
console.log(persona);

const nuevaPersona = { ...persona, ciudad: 'Madrid' };
console.log(nuevaPersona);

const arr = [1, 4, 5, 6, 7];
const nuevoArr = [...arr, 13, 26, 56];
console.log(nuevoArr);

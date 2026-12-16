//Crea un objeto que represente a una persona con propiedades como nombre, edad y un método para saludar.
//Muestra en la consola el nombre, la edad y la salida del método de saludo.
const persona = {
  nombre: 'Javier',
  edad: 46,
  saludar: function () {
    return 'Hola ' + this.nombre + ' tienes ' + this.edad;
  },
};

console.log(persona.nombre);
console.log(persona.saludar());

const peliculas = [
  {
    name: 'Matrix',
    year: 1999,
  },
  {
    name: 'Conan',
    year: 1986,
  },
  {
    name: 'Pulp Fiction',
    year: 1993,
  },
];

for (let i = 0; i < peliculas.length; i++) {
  let name = peliculas[i].name;
  let year = peliculas[i].year;

  console.log('La película ' + name + ' salió en el año ' + year);
}

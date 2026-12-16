localStorage.setItem('nombre', 'Javier');
localStorage.setItem('apellido', 'Arias');
console.log(localStorage.getItem('nombre'));

console.log(
  `Hola mi nombre es ${localStorage.getItem('nombre')} ${localStorage.getItem(
    'apellido'
  )}`
);

localStorage.removeItem('apellido');

localStorage.clear();
console.log(localStorage);

localStorage.setItem('nombre', 'Pedro');
console.log(localStorage);

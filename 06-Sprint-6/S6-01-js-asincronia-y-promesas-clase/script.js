let nombre1;
let nombre2;

const nombrePromesa1 = new Promise((resolve) => {
  setTimeout(() => {
    nombre1 = 'Pedro';
    resolve(nombre1);
  }, 1000);
});

const nombrePromesa2 = new Promise((resolve) => {
  setTimeout(() => {
    nombre1 = 'Juan';
    resolve(nombre1);
  }, 3000);
});

nombrePromesa1
  .then((nombre) => {
    console.log('Esta es la respuesta del resolve después de 1sec ', nombre);
    return nombrePromesa2;
  })
  .then((nombre) =>
    console.log('Esta es la respuesta del resolve después de 3sec ', nombre)
  );

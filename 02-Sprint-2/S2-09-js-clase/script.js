// Declara una variable que almacene un número.
const number = 0;

//Utiliza un condicional if para verificar si el número es positivo, negativo o cero.
//Basándote en la clasificación anterior, muestra un mensaje adecuado en la consola.
if (number > 0) {
  console.log('El número ' + number + ' es un número positivo');
} else if (number < 0) {
  console.log('El número ' + number + ' es un número negativo');
} else {
  console.log('El número ' + number + ' es igual a 0');
}

//Declara una variable que almacene la edad de una persona.
const edad = 19;

//Utiliza el operador ternario para verificar si la persona es mayor de edad o no.
//Muestra un mensaje apropiado en la consola en función del resultado de la verificación.
edad >= 18
  ? console.log('Esta persona es mayor de edad')
  : console.log('Esta persona no es mayor de edad');

//Uso de prompt()
const edadMensaje = prompt('Intriduce tu edad');

edadMensaje >= 18
  ? console.log('Esta persona es mayor de edad')
  : console.log('Esta persona no es mayor de edad');

const numberOne = prompt('Introduce el primer número');
const numberTwo = prompt('Introduce el segundo número');

numberOne > numberTwo
  ? console.log(
      'El primer número introducido ' + numberOne + ' es mayor que ' + numberTwo
    )
  : console.log(
      'El segundo número introducido ' +
        numberTwo +
        ' es mayor que ' +
        numberOne
    );

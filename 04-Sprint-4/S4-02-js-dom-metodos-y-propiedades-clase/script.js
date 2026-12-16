//Tu código aquí
const boxOne = document.querySelector('.boxContainer');
const boxTwo = document.querySelectorAll('.boxContainer');
const textOne = document.getElementById('textChange');
const elementOne = document.getElementById('elementChange');

textOne.textContent = 'texto cambiado';
elementOne.innerHTML = '<ul><li>Item1</li><li>Item2</li><li>Item3</li></ul>';

console.log(boxTwo[1]);
console.log(textOne.textContent);
console.log(elementOne);

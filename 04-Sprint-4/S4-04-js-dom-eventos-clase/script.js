//Tu código aquí
const boxOne = document.querySelector('.boxContainer');
const boxTwo = document.querySelectorAll('.boxContainer')[1];
const textOne = document.getElementById('textChange');
const elementOne = document.getElementById('elementChange');

textOne.textContent = 'texto cambiado';
elementOne.innerHTML = '<ul><li>Item1</li><li>Item2</li><li>Item3</li></ul>';
const elementSection = document.createElement('section');
const elementArticle = document.createElement('article');

elementSection.appendChild(elementArticle);
elementSection.insertAdjacentHTML('afterbegin', '<p>Esto es un NODO nuevo</p>');

boxTwo.appendChild(elementSection);

const pulse = document.getElementById('pulse');
const addText = document.getElementById('addText');

pulse.addEventListener('click', () => {
  addText.textContent = 'OUYEAH!!!';
});

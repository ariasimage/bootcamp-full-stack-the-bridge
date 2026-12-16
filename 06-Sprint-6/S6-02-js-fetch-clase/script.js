//tu código aquí

const getJokeButton = document.getElementById('getjokesButton');
const jokeArea = document.getElementById('jokeArea');

getJokeButton.addEventListener('click', () => {
  fetch('https://api.chucknorris.io/jokes/random')
    .then((response) => {
      if (!response.ok) {
        throw new Error('La solicitud no fue exitosa');
      }
      return response.json();
    })
    .then((data) => {
      jokeArea.innerText = data.value;
    })
    .catch((error) => {
      jokeArea.innerText = 'Error: No se pudo obtener la broma';
    });
});

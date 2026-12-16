// Aquí tu código

const boton = document.getElementById('agregar');
const lista = document.getElementById('lista');

boton.addEventListener('click', () => {
  const textoUsuario = prompt('Introduce el nuevo elemento para la lista:');
  const agregarTexto = document.createElement('li');
  agregarTexto.textContent = textoUsuario;
  lista.appendChild(agregarTexto);
});

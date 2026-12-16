function sumar(a, b) {
  return a + b;
}
console.log(sumar(5, 6));

const sumar2 = (a, b) => {
  return a + b;
};
console.log(sumar2(7, 6));

const sumar3 = (a, b) => a + b;
console.log(sumar3(7, 10));

const miObjeto = {
  valor: 'este es el valor de FUNCTION',
  obtenerValor: function () {
    return this.valor;
  },
};
console.log(miObjeto.obtenerValor());

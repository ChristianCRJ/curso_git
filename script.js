// 1. Inicializar la variable del contador en 0
let contador = 0;

// 2. Obtener los elementos del DOM (HTML)
const botonSumar = document.getElementById('sum-button');
const spanValor = document.getElementById('counter-value');

// 3. Escuchar el evento de clic en el botón
botonSumar.addEventListener('click', function() {
    // Incrementar el valor en 1
    contador++;
    
    // Actualizar el texto que se muestra en la pantalla
    spanValor.textContent = contador;
});
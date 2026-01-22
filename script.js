// Obtener los elementos
const shareIcon = document.getElementById('share-icon');
const shareIconRedes = document.getElementById('share-icon-redes');
const redesDiv = document.getElementById('redes');
const personDiv = document.querySelector('.person');

// Función para alternar la visibilidad del div redes
function toggleRedes() {
    redesDiv.classList.toggle('active');
    shareIcon.classList.toggle('active');

    // Cambiar el icono entre normal y blanco
    if (shareIcon.classList.contains('active')) {
        shareIcon.src = 'images/icon-share-white.svg';
    } else {
        shareIcon.src = 'images/icon-share.svg';
    }
}

// Agregar evento de clic al icono de compartir en el div person
shareIcon.addEventListener('click', toggleRedes);

// Agregar evento de clic al icono de compartir en el div redes para cerrarlo
shareIconRedes.addEventListener('click', toggleRedes);

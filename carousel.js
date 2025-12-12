// Obtener referencias a los elementos del DOM
const carouselSlide = document.querySelector('.carousel-slide');
const slides = document.querySelectorAll('.slide');
const prevButton = document.querySelector('.prev-button');
const nextButton = document.querySelector('.next-button');
const fullscreenContainer = document.getElementById('fullscreen-container');
const fullscreenImage = document.getElementById('fullscreen-image');

let counter = 0; // Contador para la diapositiva actual
let slideWidth = slides.length > 0 ? slides[0].offsetWidth : 0; // Ancho de una diapositiva

// Función para actualizar el ancho de la diapositiva en caso de redimensionamiento
const updateSlideWidth = () => {
    if (slides.length > 0) {
        slideWidth = slides[0].offsetWidth;
        // Asegura que el carrusel se reposicione correctamente después de un redimensionamiento
        carouselSlide.style.transition = 'none'; // Desactiva la transición temporalmente
        carouselSlide.style.transform = `translateX(${ -slideWidth * counter }px)`;
        setTimeout(() => {
            carouselSlide.style.transition = 'transform 0.6s ease-in-out'; // Reactiva la transición
        }, 50); // Pequeño retraso para asegurar que el DOM se actualice
    }
};

// Inicializar el carrusel en la primera diapositiva
updateSlideWidth(); // Llama al inicio para establecer el ancho inicial
window.addEventListener('resize', updateSlideWidth); // Actualiza al redimensionar la ventana

// Función para mover el carrusel a la diapositiva actual
const moveToSlide = () => {
    carouselSlide.style.transform = `translateX(${ -slideWidth * counter }px)`;
};

// Event listener para el botón "Siguiente"
nextButton.addEventListener('click', () => {
    if (counter < slides.length - 1) { // Si no es la última diapositiva
        counter++;
        moveToSlide();
    } else {
        // Opcional: Volver al inicio si llega al final
        // counter = 0;
        // moveToSlide();
    }
});

// Event listener para el botón "Anterior"
prevButton.addEventListener('click', () => {
    if (counter > 0) { // Si no es la primera diapositiva
        counter--;
        moveToSlide();
    } else {
        // Opcional: Ir a la última diapositiva si llega al inicio
        // counter = slides.length - 1;
        // moveToSlide();
    }
});

// --- Funcionalidad de Pantalla Completa ---

// Función para abrir la imagen en pantalla completa
function openFullscreen(imageSrc) {
    fullscreenImage.src = imageSrc; // Establece la fuente de la imagen en pantalla completa
    fullscreenContainer.style.display = 'flex'; // Muestra el contenedor

    // Solicitar modo de pantalla completa al navegador
    if (fullscreenContainer.requestFullscreen) {
        fullscreenContainer.requestFullscreen();
    } else if (fullscreenContainer.mozRequestFullScreen) { /* Firefox */
        fullscreenContainer.mozRequestFullScreen();
    } else if (fullscreenContainer.webkitRequestFullscreen) { /* Chrome, Safari & Opera */
        fullscreenContainer.webkitRequestFullscreen();
    } else if (fullscreenContainer.msRequestFullscreen) { /* IE/Edge */
        fullscreenContainer.msRequestFullscreen();
    }
}

// Función para cerrar la pantalla completa
function closeFullscreen() {
    // Salir del modo de pantalla completa del navegador
    if (document.exitFullscreen) {
        document.exitFullscreen();
    } else if (document.mozCancelFullScreen) { /* Firefox */
        document.mozCancelFullScreen();
    } else if (document.webkitExitFullscreen) { /* Chrome, Safari & Opera */
        document.webkitExitFullscreen();
    } else if (document.msExitFullscreen) { /* IE/Edge */
        document.msExitFullscreen();
    }
    fullscreenContainer.style.display = 'none'; // Oculta el contenedor
}

// Event listener para cada imagen del carrusel para abrir en pantalla completa
slides.forEach(slide => {
    const img = slide.querySelector('img');
    if (img) {
        img.addEventListener('click', () => {
            openFullscreen(img.src);
        });
    }
});

// Event listener para cerrar la pantalla completa al hacer clic en el contenedor oscuro
fullscreenContainer.addEventListener('click', closeFullscreen);

// Evitar que el clic directamente sobre la imagen en pantalla completa la cierre
fullscreenImage.addEventListener('click', (event) => {
    event.stopPropagation(); // Detiene la propagación del evento para que no llegue al contenedor
});

// Opcional: Cerrar pantalla completa con la tecla 'Escape'
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && document.fullscreenElement) {
        closeFullscreen();
    }
});
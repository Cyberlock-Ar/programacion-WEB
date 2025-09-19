document.addEventListener('DOMContentLoaded', function() {
    const burgerMenu = document.querySelector('.burger-menu');
    const navLinks = document.querySelector('.nav-links');

    // Funcionalidad del menú hamburguesa
    burgerMenu.addEventListener('click', function() {
        navLinks.classList.toggle('active');
    });

    // Cierra el menú al hacer clic en un enlace (útil para móviles)
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
            }
        });
    });

    // Opcional: Cerrar el menú si se hace clic fuera de él
    document.addEventListener('click', function(event) {
        if (!navLinks.contains(event.target) && !burgerMenu.contains(event.target)) {
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
            }
        }
    });

    // Animaciones al hacer scroll con Intersection Observer
    const animateElements = document.querySelectorAll('.animate-on-scroll');

    const observerOptions = {
        root: null, // viewport
        rootMargin: '0px',
        threshold: 0.1 // El elemento es visible en un 10%
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                // Si quieres que la animación ocurra solo una vez, descomenta la siguiente línea:
                // observer.unobserve(entry.target);
            } else {
                // Si quieres que la animación se repita cada vez que el elemento sale y entra en vista, descomenta la siguiente línea:
                // entry.target.classList.remove('is-visible');
            }
        });
    }, observerOptions);

    // Asegurarse de que los elementos ya visibles al cargar también se animen
    animateElements.forEach(element => {
        observer.observe(element);
        // Esto ayuda en móviles donde el scroll puede ser mínimo al cargar.
        if (element.getBoundingClientRect().top < window.innerHeight && element.getBoundingClientRect().bottom > 0) {
            element.classList.add('is-visible');
        }
    });


    // --- LÓGICA DE LA GALERÍA MODAL ---
    const galleryItems = document.querySelectorAll('.gallery-item-wrapper');
    const imageModal = document.getElementById('imageModal');
    const modalImage = document.querySelector('.modal-image');
    const modalClose = document.querySelector('.modal-close');
    const prevArrow = document.querySelector('.prev-arrow');
    const nextArrow = document.querySelector('.next-arrow');

    let currentImageIndex = 0;
    let galleryImagesArray = []; // Para almacenar las imágenes de la galería para navegación

    // Cargar las imágenes en el array una vez que el DOM esté listo
    galleryItems.forEach(item => {
        const img = item.querySelector('img');
        galleryImagesArray.push({
            src: img.dataset.originalSrc || img.src, // Usa data-original-src si existe, sino src
            alt: img.alt
        });
    });

    // Función para abrir el modal
    function openModal(index) {
        currentImageIndex = index;
        modalImage.src = galleryImagesArray[currentImageIndex].src;
        modalImage.alt = galleryImagesArray[currentImageIndex].alt;
        imageModal.style.display = 'flex'; // Usar flex para centrado
        document.body.style.overflow = 'hidden'; // Evitar scroll en el body
    }

    // Función para cerrar el modal
    modalClose.addEventListener('click', function() {
        imageModal.style.display = 'none';
        document.body.style.overflow = 'auto'; // Restaurar scroll
    });

    // Cerrar modal al hacer clic fuera de la imagen (pero dentro del overlay)
    imageModal.addEventListener('click', function(event) {
        if (event.target === imageModal) {
            imageModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });

    // Navegación entre imágenes
    function showNextImage() {
        currentImageIndex = (currentImageIndex + 1) % galleryImagesArray.length;
        modalImage.src = galleryImagesArray[currentImageIndex].src;
        modalImage.alt = galleryImagesArray[currentImageIndex].alt;
    }

    function showPrevImage() {
        currentImageIndex = (currentImageIndex - 1 + galleryImagesArray.length) % galleryImagesArray.length;
        modalImage.src = galleryImagesArray[currentImageIndex].src;
        modalImage.alt = galleryImagesArray[currentImageIndex].alt;
    }

    nextArrow.addEventListener('', showNextImage);
    prevArrow.addEventListener('', showPrevImage);

    // Abrir modal al hacer clic en cualquier imagen de la galería
    galleryItems.forEach((item, index) => {
        item.addEventListener('', () => openModal(index));
    });

    // Navegación con teclado (flechas izquierda/derecha)
    document.addEventListener('keydown', function(event) {
        if (imageModal.style.display === 'flex') { // Solo si el modal está abierto
            if (event.key === 'ArrowRight') {
                showNextImage();
            } else if (event.key === 'ArrowLeft') {
                showPrevImage();
            } else if (event.key === 'Escape') { // Cerrar con Escape
                imageModal.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        }
    });

    // Navegación con gestos táctiles (swipe) para el modal
    let touchStartX = 0;
    let touchEndX = 0;

    modalImage.addEventListener('touchstart', (e) => {
        touchStartX = e.touches[0].clientX;
    });

    modalImage.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].clientX;
        handleGesture();
    });

    function handleGesture() {
        if (imageModal.style.display === 'flex') {
            const swipeThreshold = 50; // Pixels required for a swipe

            if (touchEndX < touchStartX - swipeThreshold) {
                // Swipe left (next image)
                showNextImage();
            } else if (touchEndX > touchStartX + swipeThreshold) {
                // Swipe right (previous image)
                showPrevImage();
            }
        }
    }

});

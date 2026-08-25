document.addEventListener('DOMContentLoaded', function() {
    crearGaleria() 
    navegacionFija();
    resaltarEnlace();
    scrollNav();
})


function navegacionFija() {
    const header = document.querySelector("header");
    const sobreFestival = document.querySelector('.sobre-festival');
    document.addEventListener("scroll",function() {
        if(sobreFestival.getBoundingClientRect().bottom < 1) {
            header.classList.add("fijo");
        } else {
            header.classList.remove("fijo");
        }
    })
};

function crearGaleria() {
    const galeria = document.querySelector('.galeria-imagenes');
    const CANTIDAD_IMAGENES = 16;   

    for (let i = 1; i <= CANTIDAD_IMAGENES; i++) {
        const imagen = document.createElement('PICTURE');
        imagen.innerHTML = `
        <source srcset="dist/img/gallery/thumb/${i}.avif" type="image/avif">
        <source srcset="dist/img/gallery/thumb/${i}.webp" type="image/webp">
        <img loading="lazy" width="200" height="300" src="dist/img/gallery/thumb/${i}.jpg" alt="imagen galeria">
        `;

        imagen.onclick = function() {
            mostrarImagen(i);
        }
        
        galeria.appendChild(imagen);
    }
}

function mostrarImagen(i) { 
    const imagen = document.createElement('PICTURE');
        imagen.innerHTML = `
        <source srcset="dist/img/gallery/full/${i}.avif" type="image/avif">
        <source srcset="dist/img/gallery/full/${i}.webp" type="image/webp">
        <img loading="lazy" width="200" height="300" src="dist/img/gallery/full/${i}.jpg" alt="imagen galeria">
        `;


    const modal = document.createElement("div");
    modal.classList.add("modal");
    modal.onclick = cerrarModal;

    const cerrarModalBtn = document.createElement("BUTTON");
    cerrarModalBtn.textContent = "X";
    cerrarModalBtn.classList.add("cerrar-modal");
    cerrarModalBtn.onclick = cerrarModal;

    modal.appendChild(imagen);
    modal.appendChild(cerrarModalBtn);

    const body = document.querySelector('body');
    body.appendChild(modal);
    body.classList.add("overflow-hidden");

    
}

function cerrarModal() {
    const modal = document.querySelector('.modal');
    modal.classList.add('fade-out');

    setTimeout(() => {
    modal?.remove();
    const body = document.querySelector('body');
    body.classList.remove("overflow-hidden");
    }, 500);
}

function resaltarEnlace() {
    document.addEventListener('scroll', function() {
        const sections= document.querySelectorAll('section');
        const navLinks = document.querySelectorAll('.navegacion-principal a');
        
        
        let actual = "";
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;

            if(window.scrollY >= (sectionTop - sectionHeight / 3)) {
                actual = section.id;
            }
        })

        navLinks.forEach(link => {
            link.classList.remove("active");
            if(link.getAttribute("href") === "#" + actual) {
                link.classList.add("active");
            }
        })
})
}

function scrollNav() {
    const navLinks = document.querySelectorAll('.navegacion-principal a');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const seccion = document.querySelector(e.target.getAttribute("href"));
            seccion.scrollIntoView({
                behavior: "smooth"
            });
        })
    })

}

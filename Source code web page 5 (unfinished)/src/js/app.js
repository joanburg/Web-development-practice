document.addEventListener("DOMContentLoaded", function() {
    eventListeners();

    darkMode();
})

function darkMode() {
    const prefiereDarkMode = window.matchMedia("(prefers-color-scheme: dark)");
    const boton = document.querySelector(".dark-mode-boton");

    // Leer modo guardado por el usuario (si existe)
    const modoGuardado = localStorage.getItem("modo-oscuro");

    if (modoGuardado) {
        if (modoGuardado === "true") {
            document.body.classList.add("dark-mode");
        } else {
            document.body.classList.remove("dark-mode");
        }
    } else {
        // Si no hay preferencia guardada, usar la del sistema
        if (prefiereDarkMode.matches) {
            document.body.classList.add("dark-mode");
        } else {
            document.body.classList.remove("dark-mode");
        }
    }

    // Escuchar cambios en la preferencia del sistema SOLO si no hay preferencia guardada
    prefiereDarkMode.addEventListener("change", function () {
        if (!localStorage.getItem("modo-oscuro")) {
            if (prefiereDarkMode.matches) {
                document.body.classList.add("dark-mode");
            } else {
                document.body.classList.remove("dark-mode");
            }
        }
    });

    // Cambiar modo manualmente y guardar preferencia
    boton.addEventListener("click", function () {
        document.body.classList.toggle("dark-mode");

        // Guardar en localStorage
        const tieneDarkMode = document.body.classList.contains("dark-mode");
        localStorage.setItem("modo-oscuro", tieneDarkMode);
    });
}

function eventListeners() {
    const mobileMenu = document.querySelector(".mobile-menu");
    mobileMenu.addEventListener("click", navegacionResponsive);
}

function navegacionResponsive() {
    const navegacion = document.querySelector(".navegacion");

    navegacion.classList.toggle("mostrar");
    // if(navegacion.classList.contains("mostrar")) {
    //     navegacion.classList.remove("mostrar");
    // } else {
    //     navegacion.classList.add("mostrar");
    // }
}

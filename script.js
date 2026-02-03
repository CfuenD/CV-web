// Cursos
const btnCursos = document.getElementById("btn-cursos");
const listaCursos = document.getElementById("lista-cursos");

btnCursos.addEventListener("click", () => {
    listaCursos.classList.toggle("d-none");

    if (listaCursos.classList.contains("d-none")) {
        btnCursos.textContent = "Mostrar";
    } else {
        btnCursos.textContent = "Ocultar";
    }
});

// Aptitudes
const btnAptitudes = document.getElementById("btn-aptitudes");
const listaAptitudes = document.getElementById("lista-aptitudes");

btnAptitudes.addEventListener("click", () => {
    listaAptitudes.classList.toggle("d-none");

    if (listaAptitudes.classList.contains("d-none")) {
        btnAptitudes.textContent = "Mostrar";
    } else {
        btnAptitudes.textContent = "Ocultar";
    }
});


// Modo claro / oscuro
const btnTheme = document.getElementById("toggle-theme");

btnTheme.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        btnTheme.textContent = "☀️";
    } else {
        btnTheme.textContent = "🌙";
    }
});

// Animación al hacer scroll 
const reveals = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
               entry.target.classList.add("active");
            } else {
                entry.target.classList.remove("active");
            }
        });
    },
    {
        threshold: 0.2
    }
);

reveals.forEach((section) => {
    observer.observe(section);
});

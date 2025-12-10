// Botón "Aprender más" con desplazamiento suave
document.querySelector(".btn-aprender").addEventListener("click", () => {
    document.querySelector("#formulario").scrollIntoView({
        behavior: "smooth"
    });
});

// Capturar el formulario y agregar interactividad
const form = document.querySelector("form");

form.addEventListener("submit", (e) => {
    e.preventDefault(); // Evita que se envíe de verdad

    // Alerta personalizada
    alert("No se pudo enviar porque no tengo base de datos xd");
});

// Efecto al pasar el mouse por botones y enlaces
document.querySelectorAll("a, button").forEach(elemento => {
    elemento.addEventListener("mouseover", () => {
        elemento.style.transform = "scale(1.05)";
        elemento.style.transition = "0.2s";
    });

    elemento.addEventListener("mouseout", () => {
        elemento.style.transform = "scale(1)";
    });
});


// Alerta de bienvenida
window.onload = () => {
    console.log("¡Bienvenido al proyecto de Hierve el Agua!");
};

// Scroll suave al hacer clic en el menú
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});
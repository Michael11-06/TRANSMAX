// main.js

// Selección de elementos
const toggle = document.querySelector('.menu-toggle');
const menu = document.querySelector('nav ul');

// Función para abrir/cerrar el menú en móvil
toggle.addEventListener('click', () => {
    menu.classList.toggle('active');
    toggle.classList.toggle('open'); // Para animación de X si quieres agregar
});

// Opcional: cerrar el menú al hacer click en un enlace
const menuLinks = document.querySelectorAll('nav ul li a');

menuLinks.forEach(link => {
    link.addEventListener('click', () => {
        if(menu.classList.contains('active')) {
            menu.classList.remove('active');
            toggle.classList.remove('open');
        }
    });
});

// WhatsApp flotante (puedes agregar animación o mostrar mensaje emergente si quieres)
const whatsappBtn = document.querySelector('.whatsapp-button');

document.getElementById('whatsappForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    
    const whatsappNumber = '18493851986'; // Cambia por tu número de WhatsApp
    const text = `Name: ${name}%0AEmail: ${email}%0AMessage: ${message}`;
    
    const url = `https://wa.me/${whatsappNumber}?text=${text}`;
    window.open(url, '_blank');
});

// Seleccionamos el botón de suscripción del footer
const footerBtn = document.querySelector('.footer-newsletter button');

// Evento click para abrir el cliente de correo
footerBtn.addEventListener('click', () => {
    const email = "pimentelgonzalezmichaeljosue@gmail.com"; // tu correo
    const subject = encodeURIComponent("Contacto desde la página web");
    const body = encodeURIComponent("Hola, quiero recibir más información sobre TransMax Logistics.");
    
    // Abrir cliente de correo predeterminado
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
});

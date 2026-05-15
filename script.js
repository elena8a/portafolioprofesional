document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // 1. SALUDO DINÁMICO (Sensible a la hora local)
    // ==========================================
    const greetingElement = document.getElementById('dynamic-greeting');
    if (greetingElement) {
        const hour = new Date().getHours();
        let greeting = "Buenas noches";
        
        if (hour >= 5 && hour < 12) {
            greeting = "Buenos días";
        } else if (hour >= 12 && hour < 19) {
            greeting = "Buenas tardes";
        }
        greetingElement.innerText = greeting;
    }

    // ==========================================
    // 2. EFECTO SPOTLIGHT (Rastreo del Ratón sobre las Cajas)
    // ==========================================
    document.getElementById("bento-container").onmousemove = e => {
        for(const box of document.getElementsByClassName("bento-box")) {
            const rect = box.getBoundingClientRect(),
                  x = e.clientX - rect.left,
                  y = e.clientY - rect.top;

            // Inyecta las coordenadas (x,y) en las variables de CSS
            box.style.setProperty("--mouse-x", `${x}px`);
            box.style.setProperty("--mouse-y", `${y}px`);
        };
    }

    // ==========================================
    // 3. COPIAR EMAIL AL PORTAPAPELES
    // ==========================================
    const btnCopy = document.getElementById('btn-copy');
    const emailText = document.getElementById('mi-email');
    
    if (btnCopy && emailText) {
        btnCopy.addEventListener('click', () => {
            navigator.clipboard.writeText(emailText.innerText).then(() => {
                // Cambia el ícono temporalmente para dar feedback visual
                const originalIcon = btnCopy.innerHTML;
                btnCopy.innerHTML = '<i class="fa-solid fa-check"></i>';
                setTimeout(() => {
                    btnCopy.innerHTML = originalIcon;
                }, 2000);
            });
        });
    }

    // ==========================================
    // 4. EFECTO REVEAL EN CASCADA (Subtítulo)
    // ==========================================
    const subtitle = document.getElementById('reveal-subtitle');
    if (subtitle) {
        const text = subtitle.dataset.value;
        subtitle.innerHTML = text.split(" ").map(word => `<span>${word}</span>`).join("");
        
        setTimeout(() => {
            subtitle.classList.add('active');
            const spans = subtitle.querySelectorAll('span');
            spans.forEach((span, index) => {
                span.style.transitionDelay = `${index * 0.1}s`; // Corregido el error de la 's'
            });
        }, 200);
    }

    // ==========================================
    // 5. ANIMACIÓN DE APARICIÓN AL HACER SCROLL
    // ==========================================
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal-on-scroll').forEach((el) => observer.observe(el));

    // ==========================================
    // 6. MODO OSCURO CON LOCALSTORAGE
    // ==========================================
    const themeBtn = document.getElementById('theme-toggle');
    const body = document.body;
    const themeIcon = themeBtn.querySelector('i');

    if (localStorage.getItem('theme') === 'dark') {
        body.classList.add('dark-theme');
        themeIcon.classList.replace('fa-moon', 'fa-sun');
    }

    themeBtn.addEventListener('click', () => {
        body.classList.toggle('dark-theme');
        const isDark = body.classList.contains('dark-theme');
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
        
        if(isDark) {
            themeIcon.classList.replace('fa-moon', 'fa-sun');
        } else {
            themeIcon.classList.replace('fa-sun', 'fa-moon');
        }
    });

    // ==========================================
    // 7. VALIDACIÓN DE FORMULARIO SIN RECARGAR
    // ==========================================
    const form = document.getElementById('contact-form');
    const formMensajes = document.getElementById('form-mensajes');

    if(form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const nombre = document.getElementById('nombre').value.trim();
            const email = document.getElementById('email').value.trim();
            const mensaje = document.getElementById('mensaje').value.trim();
            
            formMensajes.className = ''; 
            
            if (!nombre || !email || !mensaje) {
                formMensajes.innerHTML = '⚠️ Completa todos los campos.';
                formMensajes.classList.add('error');
                return;
            }

            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                formMensajes.innerHTML = '⚠️ Ingresa un correo válido.';
                formMensajes.classList.add('error');
                return;
            }

            formMensajes.innerHTML = '✅ ¡Mensaje enviado con éxito!';
            formMensajes.classList.add('exito');
            form.reset();
        });
    }
});
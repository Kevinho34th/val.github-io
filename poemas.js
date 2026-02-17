document.addEventListener('DOMContentLoaded', () => {
    const rainContainer = document.getElementById('rain-canvas');
    
    // IMPORTANTE: Aquí agregamos el nombre de tu carpeta antes de la foto
    // Si tu carpeta tiene espacios, se escribe exactamente igual
    const carpeta = 'fotos val/'; 

    // Lista de los nombres de tus archivos (asegúrate de que la extensión .jpg o .png sea correcta)
    const nombresArchivos = [
        'ternura.jpeg', 
        'perfecta.jpeg', 
        'recuerdo 9.jpeg',
        'kiss.jpeg'
    ];

    function createFallingPhoto() {
        const photo = document.createElement('img');
        
        // Combinamos la carpeta con el nombre del archivo
        const nombreAleatorio = nombresArchivos[Math.floor(Math.random() * nombresArchivos.length)];
        photo.src = carpeta + nombreAleatorio; 
        
        photo.classList.add('falling-photo');
        
        // Configuración de la animación
        photo.style.left = Math.random() * 100 + 'vw';
        photo.style.animationDuration = (Math.random() * 3 + 4) + 's';
        
        const size = (Math.random() * 40 + 60) + 'px';
        photo.style.width = size;
        photo.style.height = size;

        // Si la foto no carga, te avisará en la consola (F12 en el navegador)
        photo.onerror = function() {
            console.error("Error: No encontré " + photo.src + ". Revisa que el nombre sea idéntico.");
            this.remove();
        };

        rainContainer.appendChild(photo);

        setTimeout(() => {
            photo.remove();
        }, 7000);
    }

    setInterval(createFallingPhoto, 600);
});

document.addEventListener('DOMContentLoaded', () => {
    const music = document.getElementById('background-music');
    const muteBtn = document.getElementById('mute-btn');

    // Intentar reproducir la música al cargar (si el navegador lo permite)
    // Como viene de hacer clic en index.html, es muy probable que funcione.
    music.volume = 0.5; // Volumen al 50% para que sea suave
    
    const playPromise = music.play();

    if (playPromise !== undefined) {
        playPromise.catch(error => {
            console.log("El navegador bloqueó el autoplay. Sonará al primer clic.");
            // Si el navegador bloquea, reproducir al primer clic en cualquier parte
            document.body.addEventListener('click', () => {
                music.play();
            }, { once: true });
        });
    }

    // Botón para pausar/reproducir
    muteBtn.addEventListener('click', () => {
        if (music.paused) {
            music.play();
            muteBtn.innerHTML = "🎵";
        } else {
            music.pause();
            muteBtn.innerHTML = "🔇";
        }
    });

    /* ... aquí sigue tu código de la lluvia de fotos que ya teníamos ... */
});

// Función para las palabras que salen del corazón
function createFloatingText(event) {
    const container = event.currentTarget;
    
    const frases = [
        "Te quiero mucho, Val🐧",
        "Tus ojos café son mi deleite",
        "Escucharte es un placer",
        "Lucho por ti",
        "aesthetic JAJAJA",
        "Me encantas",
        "Quiero caminar contigo",
        "Mi decisión es estar",
        "Tu risa es mi sonido preferido.",
        "Eres la coincidencia más linda de mi vida.",
        "Tu felicidad es mi mayor meta.",
        "Prometo cuidarte en cada órbita de nuestra vida.",
        "Te quiero hoy, mañana y en todas mis vidas.",
        "Simplemente tú.",
        "❤️"
    ];

    const word = document.createElement('div');
    word.className = 'floating-word';
    
    // Seleccionar frase aleatoria
    word.innerText = frases[Math.floor(Math.random() * frases.length)];

    // Posición inicial (centrada en el corazón)
    word.style.left = "50%";
    word.style.top = "0px";

    container.appendChild(word);

    // Eliminar después de la animación para no saturar la memoria
    setTimeout(() => {
        word.remove();
    }, 2500);
}
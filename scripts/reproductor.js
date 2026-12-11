var maximo;
var medio;
var barra;
var progreso;
var play;
var bucle;

function redimensionaBarra() {
    if (!medio.ended) {
        var total = parseInt(medio.currentTime * maximo / medio.duration);
        progreso.style.width = total + "px";
    } else {
        progreso.style.width = "0px";
        play.value = "\u25BA";
        window.clearInterval(bucle);
    }
}

/* Desplazar el vídeo pulsando la barra */

function desplazarMedio(e) {
    if (!medio.paused && !medio.ended) {
        var ratonX = e.pageX - barra.offsetLeft;
        var nuevoTiempo = ratonX * medio.duration / maximo;

        medio.currentTime = nuevoTiempo;
        progreso.style.width = ratonX + "px";
    }
}

/* Reproducir y pausar */

function accionPlay() {
    if (!medio.paused && !medio.ended) {
        medio.pause();
        play.value = "\u25BA";
        window.clearInterval(bucle);
    } else {
        medio.play();
        play.value = "||";
        bucle = setInterval(redimensionaBarra, 1000);
    }
}

/* Reiniciar el vídeo */

function reiniciarVideo() {
    if (medio.currentTime > 0) {
        medio.currentTime = 0;
        progreso.style.width = "0px";
        medio.play();

        play.value = "||";
        window.clearInterval(bucle);
        bucle = setInterval(redimensionaBarra, 1000);
    }
}

/* Retroceder cinco segundos */

function retrasarVideo() {
    medio.currentTime = Math.max(0, medio.currentTime - 5);
}

/* Adelantar cinco segundos */

function adelantarVideo() {
    medio.currentTime = Math.min(medio.duration, medio.currentTime + 5);
}

/* Silenciar y activar sonido */

function silenciarVideo() {
    medio.muted = !medio.muted;

    if (medio.muted) {
        document.getElementById("silenciar").value = "escuchar";
    } else {
        document.getElementById("silenciar").value = "silenciar";
    }
}

/* Bajar volumen */

function menosVolumen() {
    medio.volume = Math.max(0, medio.volume - 0.1);
}

/* Subir volumen */

function masVolumen() {
    medio.volume = Math.min(1, medio.volume + 0.1);
}

/* Inicializar reproductor */

function iniciar() {
    maximo = 700;

    medio = document.getElementById("medio");
    barra = document.getElementById("barra");
    progreso = document.getElementById("progreso");
    play = document.getElementById("play");

    var reiniciar = document.getElementById("reiniciar");
    var retrasar = document.getElementById("retrasar");
    var adelantar = document.getElementById("adelantar");
    var silenciar = document.getElementById("silenciar");
    var menos = document.getElementById("menosVolumen");
    var mas = document.getElementById("masVolumen");

    play.addEventListener("click", accionPlay, false);
    barra.addEventListener("click", desplazarMedio, false);

    reiniciar.addEventListener("click", reiniciarVideo, false);
    retrasar.addEventListener("click", retrasarVideo, false);
    adelantar.addEventListener("click", adelantarVideo, false);
    silenciar.addEventListener("click", silenciarVideo, false);
    menos.addEventListener("click", menosVolumen, false);
    mas.addEventListener("click", masVolumen, false);
}

window.addEventListener("load", iniciar, false);
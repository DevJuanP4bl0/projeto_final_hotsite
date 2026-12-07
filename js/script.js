const dataMaratona = new Date("2026-12-26T07:00:00-03:00").getTime();

function doisDigitos(numero) {
    return String(numero).padStart(2, "0");
}

function atualizarContador() {
    const agora = Date.now();

    let diferenca = dataMaratona - agora;

    if (diferenca < 0) diferenca = 0;

    const dias = Math.floor(diferenca / (1000 * 60 * 60 * 24));
    const horas = Math.floor((diferenca / (1000 * 60 * 60)) % 24);
    const minutos = Math.floor((diferenca / (1000 * 60)) % 60);
    const segundos = Math.floor((diferenca / 1000) % 60);

    document.getElementById("dias").textContent = doisDigitos(dias);
    document.getElementById("horas").textContent = doisDigitos(horas);
    document.getElementById("minutos").textContent = doisDigitos(minutos);
    document.getElementById("segundos").textContent = doisDigitos(segundos);
}

// Só roda se o contador estiver na página, permitindo reutilização do JS
if (document.getElementById("dias")) {
    atualizarContador();
    setInterval(atualizarContador, 1000);
}

const carrossel = document.getElementById("carousel-hot");

if (carrossel) {
    const carrosselInner = carrossel.querySelector(".carousel-inner");
    const indicadores = carrossel.querySelector(".carousel-indicators");

    const fotos = [...carrosselInner.querySelectorAll("img")].map((img) => ({
        src: img.getAttribute("src"),
        alt: img.getAttribute("alt") || ""
    }));

    const telaPequena = window.matchMedia("(max-width: 767px)");

    function montarCarrossel() {
        const fotosPorSlide = telaPequena.matches ? 2 : 5;

        const carrosselAntigo = bootstrap.Carousel.getInstance(carrossel);

        if (carrosselAntigo) {
            carrosselAntigo.pause();
            carrosselAntigo.dispose();
        }

        carrosselInner.innerHTML = "";
        indicadores.innerHTML = "";

        for (let i = 0; i < fotos.length; i += fotosPorSlide) {
            const numeroSlide = i / fotosPorSlide;

            const slide = document.createElement("div");
            slide.className = "carousel-item" + (numeroSlide === 0 ? " active" : "");

            const galeria = document.createElement("div");
            galeria.className = "galeria";

            fotos.slice(i, i + fotosPorSlide).forEach((foto) => {
                const img = document.createElement("img");
                img.src = foto.src;
                img.alt = foto.alt;
                img.className = "img-carrossel";
                galeria.appendChild(img);
            });

            slide.appendChild(galeria);
            carrosselInner.appendChild(slide);

            const bolinha = document.createElement("button");
            bolinha.type = "button";
            bolinha.dataset.bsTarget = "#carousel-hot";
            bolinha.dataset.bsSlideTo = numeroSlide;
            bolinha.setAttribute("aria-label", `Slide ${numeroSlide + 1}`);
            
            if (numeroSlide === 0) {
                bolinha.classList.add("active");
                bolinha.setAttribute("aria-current", "true");
            }
            
            indicadores.appendChild(bolinha);
        }

        new bootstrap.Carousel(carrossel, { interval: 5000, ride: "carousel" });
    }

    montarCarrossel();

    telaPequena.addEventListener("change", montarCarrossel);
}
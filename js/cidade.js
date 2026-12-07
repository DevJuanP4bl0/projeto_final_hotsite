const cards = document.querySelectorAll(".card-ponto");
const modalGaleria = document.getElementById("modal-galeria");
const imagemDestaque = document.getElementById("galeria-imagem");
const tituloDestaque = document.getElementById("galeria-titulo");
const contadorDestaque = document.getElementById("galeria-contador");

const fotosGaleria = [...cards].map((card) => ({
    src: card.querySelector("img").getAttribute("src"),
    alt: card.querySelector("img").getAttribute("alt"),
    titulo: card.querySelector("h3").textContent
}));

let fotoAtual = 0;

function mostrarFoto(indice) {
    fotoAtual = (indice + fotosGaleria.length) % fotosGaleria.length;

    const foto = fotosGaleria[fotoAtual];
    imagemDestaque.src = foto.src;
    imagemDestaque.alt = foto.alt;
    tituloDestaque.textContent = foto.titulo;
    contadorDestaque.textContent = `${fotoAtual + 1} / ${fotosGaleria.length}`;
}

const modal = new bootstrap.Modal(modalGaleria);

cards.forEach((card, indice) => {
    card.addEventListener("click", () => {
        mostrarFoto(indice);
        modal.show();
    });
});

document.querySelector(".galeria-anterior").addEventListener("click", () => mostrarFoto(fotoAtual - 1));
document.querySelector(".galeria-proxima").addEventListener("click", () => mostrarFoto(fotoAtual + 1));

document.addEventListener("keydown", (evento) => {
    if (!modalGaleria.classList.contains("show")) return;

    if (evento.key === "ArrowLeft") mostrarFoto(fotoAtual - 1);

    else if (evento.key === "ArrowRight") mostrarFoto(fotoAtual + 1);

});
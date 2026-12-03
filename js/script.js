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
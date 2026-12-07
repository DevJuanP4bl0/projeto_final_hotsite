const formTermo = document.getElementById("form-termo");
const campoAceite = document.getElementById("aceite");

formTermo.addEventListener("submit", (evento) => {
    evento.preventDefault();

    formTermo.classList.add("was-validated");

    if(!campoAceite.checked) {
        campoAceite.focus();
        return;
    }

    const modal = new bootstrap.Modal(document.getElementById("modal-termo"));
    modal.show();

    formTermo.reset();
    formTermo.classList.remove("was-validated"); 
});
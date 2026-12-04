const IMC_MINIMO = 17;
const IMC_MAXIMO = 35;

const form = document.getElementById("form-inscricao");
const campoNascimento = document.getElementById("nascimento");
const campoCep = document.getElementById("cep");
const campoEndereco = document.getElementById("endereco");
const campoNumero = document.getElementById("numero");
const campoPeso = document.getElementById("peso");
const campoAltura = document.getElementById("altura");
const cepErro = document.getElementById("cep-erro");
const cepCarregando = document.querySelector(".cep-carregando");
const imcValor = document.getElementById("imc-valor");
const imcStatus = document.getElementById("imc-status");
const alertaImc = document.getElementById("alerta-imc");

function dataHoje() {
    const hoje = new Date();
    const ano = hoje.getFullYear();
    const mes = String(hoje.getMonth() + 1).padStart(2, "0");
    const dia = String(hoje.getDate()).padStart(2, "0");

    return `${ano}-${mes}-${dia}`;
}

campoNascimento.max = dataHoje();
campoNascimento.min = '1900-01-01';

function calcularImc() {
    const peso = parseFloat(campoPeso.value);
    const altura = parseFloat(campoAltura.value);

    if (!peso || !altura || altura > 3) return null;

    return peso / (altura * altura);
}

function atualizarImc() {
    const imc = calcularImc();

    imcValor.classList.remove("ok", "fora");
    imcStatus.classList.remove("fora");

    if (imc === null) {
        imcValor.textContent = "";
        imcStatus.innerHTML = '<i class="fa-solid fa-circle-check"></i><span>Faixa ideal:<br>17 a 35</span>';
        return null;
    }

    imcValor.textContent = imc.toFixed(1).replace(".", ",");

    if (imc >= IMC_MINIMO && imc <= IMC_MAXIMO) {
        imcValor.classList.add("ok");
        imcStatus.innerHTML = '<i class="fa-solid fa-circle-check"></i><span>Dentro da faixa:<br>17 a 35</span>';
    }
    else {
        imcValor.classList.add("fora");
        imcStatus.classList.add("fora");
        imcStatus.innerHTML = '<i class="fa-solid fa-circle-xmark"></i><span>Fora da faixa:<br>17 a 35</span>';
    }

    return imc;
}

campoPeso.addEventListener("input", () => {
    atualizarImc();
    alertaImc.classList.add("d-none");
});

campoAltura.addEventListener("input", () => {
    atualizarImc();
    alertaImc.classList.add("d-none");
});


let ultimoCepBuscado = "";

campoCep.addEventListener("input", () => {
    const numeros = campoCep.value.replace(/\D/g, "").slice(0, 8);
    campoCep.value = numeros.length > 5 
                   ? `${numeros.slice(0, 5)}-${numeros.slice(5)}`
                   : numeros;
    
    // Enquanto digita, limpa o erro anterior
    campoCep.setCustomValidity("");
    cepErro.textContent = "Informe um CEP válido.";

    if (numeros.length === 8 && numeros !== ultimoCepBuscado) buscarCep(numeros);
});

async function buscarCep(cep) {
    ultimoCepBuscado = cep;
    cepCarregando.classList.remove("d-none");

    try {
        // API via Cep
        const resposta = await fetch(`https://viacep.com.br/ws/${cep}/json/`);

        if (!resposta.ok) throw new Error("Erro na requisição");

        const dados = await resposta.json();

        if (cep !== ultimoCepBuscado) return;

        if (dados.erro) {
            campoCep.setCustomValidity("CEP não encontrado.");
            cepErro.textContent = "CEP não encontrado.";
            campoCep.classList.add("is-invalid");
            campoEndereco.value = "";
            return;
        }

        campoCep.classList.remove("is-invalid");

        // Monta o endereço

        const partes = [dados.logradouro, dados.bairro].filter(Boolean).join(", ");
        const cidade = `${dados.localidade}/${dados.uf}`;
        campoEndereco.value = partes ? `${partes} - ${cidade}` : cidade;

        campoNumero.focus();
    } catch (erro) {
        // Sem internet ou API fora do ar

        console.error("Falha ao buscar o CEP:", erro);
        ultimoCepBuscado = "";
        campoEndereco.placeHolder = "Não conseguimos buscar o CEP. Digite o endereço.";
        campoEndereco.focus();
    } finally {
        cepCarregando.classList.add("d-none");
    }
}

form.addEventListener("submit", (evento) => {
    evento.preventDefault();

    form.querySelectorAll('input[type="text"]').forEach((campo) => {
        campo.value = campo.value.trim();
    });

    form.classList.add("was-validated");
    campoCep.classList.remove("is-invalid");

    if (!form.checkValidity()) {
        alertaImc.classList.add("d-none");
        const primeiroInvalido = form.querySelector(":invalid");

        if (primeiroInvalido) primeiroInvalido.focus();

        return;
    }

    const imc = atualizarImc();

    if (imc === null || imc < IMC_MINIMO || imc > IMC_MAXIMO) {
        const imcTexto = imc === null ? "--" : imc.toFixed(1).replace(".", ",");

        alertaImc.innerHTML = `<i class="fa-solid fa-triangle-exclamation me-2"></i>` +
                              `<strong>Inscrição não permitida.</strong> Seu IMC é ${imcTexto}, ` +
                              `e só são aceitas inscrições com IMC entre ${IMC_MINIMO} e ${IMC_MAXIMO}.`;
        
        alertaImc.classList.remove("d-none");
        alertaImc.scrollIntoView({behavior: "smooth", block: "center"});

        return
    }

    const primeiroNome = document.getElementById("nome").value.split(" ")[0];
    document.getElementById("modal-sucesso-texto").textContent = `Parabéns, ${primeiroNome}! Sua inscrição foi enviada. ` +
                                                                 `Seu IMC: ${imc.toFixed(1).replace(".", ",")}. Nos vemos na largada!`;

    const modal = new bootstrap.Modal(document.getElementById("modal-sucesso"));
    modal.show();
    
    
    form.reset();
    form.classList.remove("was-validated");
    alertaImc.classList.add("d-none");
    ultimoCepBuscado = "";
    atualizarImc();
});
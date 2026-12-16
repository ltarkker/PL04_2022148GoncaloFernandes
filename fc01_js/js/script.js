// Clube de Programação · JavaScript
console.log("O script.js está ligado!");

// ---------- 1. Modo escuro (em todas as páginas) ----------
const botaoTema = document.querySelector("#botao-tema");

botaoTema.addEventListener("click", function () {
    const html = document.documentElement;   // o elemento <html>
    if (html.getAttribute("data-bs-theme") === "dark") {
        html.setAttribute("data-bs-theme", "light");
        botaoTema.textContent = "Modo escuro";
    } else {
        html.setAttribute("data-bs-theme", "dark");
        botaoTema.textContent = "Modo claro";
    }
});

// ---------- 2. Saudação conforme a hora (só no index) ----------
const saudacao = document.querySelector("#saudacao");

if (saudacao) {
    const hora = new Date().getHours();   // 0 a 23
    if (hora < 12) {
        saudacao.textContent = "Bom dia! Bem-vindo ao clube.";
    } else if (hora < 20) {
        saudacao.textContent = "Boa tarde! Bem-vindo ao clube.";
    } else {
        saudacao.textContent = "Boa noite! Bem-vindo ao clube.";
    }
}

// ---------- 3. Mostrar e esconder (só no index) ----------
const botaoMais = document.querySelector("#botao-mais");
const mais = document.querySelector("#mais");

if (botaoMais) {
    botaoMais.addEventListener("click", function () {
        mais.classList.toggle("d-none");
        if (mais.classList.contains("d-none")) {
            botaoMais.textContent = "Mostrar contactos";
        } else {
            botaoMais.textContent = "Esconder contactos";
        }
    });
}

// ---------- 4. Formulário de contacto (só no contactos) ----------
const form = document.querySelector("#form-contacto");
const resposta = document.querySelector("#resposta");
const erro = document.querySelector("#erro");          // S4
const mensagem = document.querySelector("#mensagem");
const contador = document.querySelector("#contador");

if (form) {
    // a cada tecla: conta os caracteres
    mensagem.addEventListener("input", function () {
        contador.textContent = mensagem.value.length + " / 500 caracteres";
    });

    // ao enviar: não sai da página e agradece
    form.addEventListener("submit", function (evento) {
        evento.preventDefault();

        // S4: mensagem curta não passa
        if (mensagem.value.length < 10) {
            erro.classList.remove("d-none");
            resposta.classList.add("d-none");
            return;
        }
        erro.classList.add("d-none");

        const nome = document.querySelector("#nome").value;
        resposta.textContent = "Obrigado, " + nome + "! Respondemos em breve.";
        resposta.classList.remove("d-none");
        form.reset();
        contador.textContent = "0 / 500 caracteres";
    });
}

// ---------- 5. S1 · O ano no rodapé (em todas as páginas) ----------
const ano = document.querySelector("#ano");

if (ano) {
    ano.textContent = new Date().getFullYear();
}

// ---------- 6. S2 · Inscrições no horário (só no horario) ----------
const botaoInscrever = document.querySelector("#botao-inscrever");
const spanInscritos = document.querySelector("#inscritos");

if (botaoInscrever) {
    let inscritos = 16;

    botaoInscrever.addEventListener("click", function () {
        inscritos = inscritos + 1;
        spanInscritos.textContent = inscritos;

        if (inscritos >= 20) {
            botaoInscrever.disabled = true;
            botaoInscrever.textContent = "Lotação esgotada";
        }
    });
}

// ---------- 7. S3 · Glossário que abre e fecha (só no regras) ----------
const termoBug = document.querySelector("#termo-bug");
const defBug = document.querySelector("#def-bug");
const termoHackathon = document.querySelector("#termo-hackathon");
const defHackathon = document.querySelector("#def-hackathon");
const termoCommit = document.querySelector("#termo-commit");
const defCommit = document.querySelector("#def-commit");

if (termoBug) {
    termoBug.addEventListener("click", function () {
        defBug.classList.toggle("d-none");
    });
}

if (termoHackathon) {
    termoHackathon.addEventListener("click", function () {
        defHackathon.classList.toggle("d-none");
    });
}

if (termoCommit) {
    termoCommit.addEventListener("click", function () {
        defCommit.classList.toggle("d-none");
    });
}

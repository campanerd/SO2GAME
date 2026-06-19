const paginasPossiveis = ["A", "B", "C", "D", "E"];
let filaFIFO = [];
let filaPaginas = [];

for (let i = 0; i < 15; i++) {
    filaPaginas.push(
        paginasPossiveis[Math.floor(Math.random() * paginasPossiveis.length)]
    );
}

let indiceAtual = 0;
let paginaAtual = filaPaginas[indiceAtual];
let quadros = ["", "", ""];
let hits = 0;
let interrupcoes = 0;
let erros = 0;
let tempoInicio = null;
let cronometroInterval = null;

function atualizarFila() {
    let html = "";
    for (let i = indiceAtual; i < filaPaginas.length; i++) {
        if (i === indiceAtual) {
            html += `<span class="pagina-atual">${filaPaginas[i]}</span>`;
        } else {
            html += `<span>${filaPaginas[i]}</span>`;
        }
    }
    document.getElementById("fila").innerHTML = html;
}

function atualizarTela() {
    document.getElementById("quadro0").innerText = quadros[0] || "-";
    document.getElementById("quadro1").innerText = quadros[1] || "-";
    document.getElementById("quadro2").innerText = quadros[2] || "-";
    document.getElementById("hits").innerText = hits;
    document.getElementById("interrupcoes").innerText = interrupcoes;
}

function calcularPontuacao(tempoSegundos) {
    const base = (hits / 15) * 60;
    const velocidade = Math.max(0, 20 - Math.floor(tempoSegundos / 10));
    const precisao = Math.max(0, 20 - erros * 4);
    return Math.min(100, Math.round(base + velocidade + precisao));
}

function proximaPagina() {
    indiceAtual++;

    if (indiceAtual >= filaPaginas.length) {

        document.querySelectorAll(".memoria button").forEach(btn => {
            btn.disabled = true;
        });

        clearInterval(cronometroInterval);
        const tempoSegundos = Math.round((Date.now() - tempoInicio) / 10) / 100;
        const pontuacao = calcularPontuacao(tempoSegundos);

        mostrarMensagem(`
            <strong>Simulação encerrada!</strong><br><br>
            Hits: ${hits} &nbsp;|&nbsp; Interrupções: ${interrupcoes} &nbsp;|&nbsp; Erros: ${erros}<br>
            Tempo: ${tempoSegundos}s<br><br>
            <strong>Pontuação: ${pontuacao} pts</strong><br><br>
            Quando uma página já estava na memória, ocorreu um <strong>Hit</strong>.<br>
            Quando uma página não estava carregada, ocorreu uma <strong>interrupção (Page Fault)</strong>.
        `);

        document.getElementById("jogarNovamente").style.display = "inline-block";

        if (typeof window.onPartidaFinalizada === "function") {
            window.onPartidaFinalizada({
                jogo: "fifo",
                pontuacao,
                hits,
                interrupcoes,
                erros,
                tempoSegundos
            });
        }

        return;
    }

    paginaAtual = filaPaginas[indiceAtual];
    atualizarFila();
    atualizarTela();
}

function iniciar() {
    tempoInicio = Date.now();

    document.querySelectorAll(".memoria button").forEach(b => b.disabled = false);

    const btnIniciar = document.getElementById("iniciar");
    btnIniciar.disabled = true;
    btnIniciar.style.display = "none";

    mostrarMensagem("Observe a página destacada na fila e escolha o quadro correto.");

    const cron = document.getElementById("cronometro");
    cron.textContent = "Tempo: 0.00s";
    cronometroInterval = setInterval(() => {
        const seg = (Date.now() - tempoInicio) / 1000;
        cron.textContent = `Tempo: ${seg.toFixed(2)}s`;
    }, 50);
}

function escolherQuadro(indice) {

    if (tempoInicio === null) return; // o teste ainda não foi iniciado

    const quadroExistente = quadros.indexOf(paginaAtual);

    if (quadroExistente !== -1) {
        if (indice !== quadroExistente) {
            erros++;
            mostrarMensagem("A página já está carregada na memória. Não é necessária uma interrupção.");
            return;
        }
        hits++;
        mostrarMensagem("HIT: A página já estava carregada na memória.");
        proximaPagina();
        return;
    }

    const quadroLivre = quadros.indexOf("");

    if (quadroLivre !== -1) {
        if (quadros[indice] !== "") {
            erros++;
            mostrarMensagem("Escolha um quadro livre.");
            return;
        }
        interrupcoes++;
        quadros[indice] = paginaAtual;
        filaFIFO.push(indice);
        mostrarMensagem(`PAGE FAULT: A página ${paginaAtual} foi carregada no Quadro ${indice + 1}.`);
        atualizarTela();
        proximaPagina();
        return;
    }

    const quadroFIFO = filaFIFO[0];

    if (indice !== quadroFIFO) {
        erros++;
        mostrarMensagem("Utilize o padrão FIFO: substitua a página mais antiga.");
        return;
    }

    interrupcoes++;
    quadros[indice] = paginaAtual;
    filaFIFO.shift();
    filaFIFO.push(indice);
    mostrarMensagem(`PAGE FAULT: A página ${paginaAtual} substituiu a página mais antiga (FIFO).`);
    atualizarTela();
    proximaPagina();
}

function mostrarMensagem(texto) {
    document.getElementById("mensagem").innerHTML = texto;
}

window.onload = function () {
    atualizarFila();
    atualizarTela();
    // Bloqueia os quadros até o jogador clicar em "Iniciar Teste".
    document.querySelectorAll(".memoria button").forEach(b => b.disabled = true);
};

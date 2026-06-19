let fila = [];
let tempoInicio = null;
let cronometroInterval = null;

let tempoP1 = Math.floor(Math.random() * 20) + 1;
let tempoP2 = Math.floor(Math.random() * 20) + 1;
let tempoP3 = Math.floor(Math.random() * 20) + 1;
let tempoP4 = Math.floor(Math.random() * 20) + 1;

window.onload = function () {

    document.getElementById("btnP1").innerHTML = `P1 (${tempoP1} ms)`;
    document.getElementById("btnP2").innerHTML = `P2 (${tempoP2} ms)`;
    document.getElementById("btnP3").innerHTML = `P3 (${tempoP3} ms)`;
    document.getElementById("btnP4").innerHTML = `P4 (${tempoP4} ms)`;

    // Bloqueia o jogo até o jogador clicar em "Iniciar Teste".
    document.querySelectorAll("#processos button").forEach(b => b.disabled = true);
    document.getElementById("calcular").disabled = true;
};

function iniciar() {
    tempoInicio = Date.now();

    document.querySelectorAll("#processos button").forEach(b => b.disabled = false);

    const btnIniciar = document.getElementById("iniciar");
    btnIniciar.disabled = true;
    btnIniciar.style.display = "none";

    const cron = document.getElementById("cronometro");
    cron.textContent = "Tempo: 0.00s";
    cronometroInterval = setInterval(() => {
        const seg = (Date.now() - tempoInicio) / 1000;
        cron.textContent = `Tempo: ${seg.toFixed(2)}s`;
    }, 50);
}

function adicionar(nome, tempo) {

    if (tempoInicio === null) return; // o teste ainda não foi iniciado

    const existe = fila.find(p => p.nome === nome);
    if (existe) return;

    fila.push({ nome, tempo });

    const btn = document.getElementById("btn" + nome);
    btn.classList.add("selecionado");
    btn.disabled = true;

    if (fila.length === 4) {
        document.getElementById("calcular").disabled = false;
    }

    atualizarTela();
}

function atualizarTela() {

    let texto = "";
    fila.forEach(p => {
        texto += `${p.nome} (${p.tempo}ms) → `;
    });
    document.getElementById("ordem").innerHTML = texto;
}

function calcularMedia(lista) {

    let espera = 0;
    let somaEspera = 0;

    lista.forEach(p => {
        somaEspera += espera;
        espera += p.tempo;
    });

    return somaEspera / lista.length;
}

function construirGantt(lista) {

    const cores = ["#3b82f6", "#10b981", "#f59e0b", "#ef4444"];
    const totalTempo = lista.reduce((soma, p) => soma + p.tempo, 0);
    let acumulado = 0;
    let html = '<div class="gantt">';

    lista.forEach((p, i) => {
        const pct = (p.tempo / totalTempo) * 100;
        html += `
            <div class="gantt-bar" style="width:${pct}%;background:${cores[i]}">
                <span>${p.nome}</span>
                <small>${acumulado}–${acumulado + p.tempo}ms</small>
            </div>
        `;
        acumulado += p.tempo;
    });

    html += "</div>";
    return html;
}

function calcular() {

    if (fila.length !== 4) {
        document.getElementById("resultado").innerHTML =
            "Selecione todos os 4 processos antes de calcular.";
        return;
    }

    let processos = [
        { nome: "P1", tempo: tempoP1 },
        { nome: "P2", tempo: tempoP2 },
        { nome: "P3", tempo: tempoP3 },
        { nome: "P4", tempo: tempoP4 }
    ];

    let ordemIdeal = [...processos].sort((a, b) => a.tempo - b.tempo);
    let mediaJogador = calcularMedia(fila);
    let mediaIdeal = calcularMedia(ordemIdeal);
    let diferenca = mediaJogador - mediaIdeal;
    let pontuacao = Math.max(0, Math.round(100 - (diferenca * 10)));

    let mensagem = "";
    if (diferenca === 0) {
        mensagem = "PERFEITO! Você encontrou a ordem ótima (SJF).";
    } else if (diferenca <= 2) {
        mensagem = "Excelente escalonamento!";
    } else if (diferenca <= 5) {
        mensagem = "Boa escolha!";
    } else {
        mensagem = "Existe uma ordem mais eficiente.";
    }

    document.getElementById("resultado").innerHTML = `
        <h3>Resultado</h3>
        <b>Sua ordem:</b>
        ${construirGantt(fila)}
        <b>Média de espera:</b> ${mediaJogador.toFixed(2)} ms
        <br><br>
        <b>Média ideal (SJF):</b> ${mediaIdeal.toFixed(2)} ms
        <br><br>
        ${mensagem}
        <br><br>
        <b>Ordem ideal:</b>
        ${construirGantt(ordemIdeal)}
        <br>
        <b>Pontuação: ${pontuacao} pts</b>
    `;

    document.getElementById("jogarNovamente").style.display = "inline-block";

    clearInterval(cronometroInterval);
    const tempoSegundos = tempoInicio ? Math.round((Date.now() - tempoInicio) / 10) / 100 : 0;

    if (typeof window.onPartidaFinalizada === "function") {
        window.onPartidaFinalizada({
            jogo: "sjf",
            pontuacao,
            mediaEspera: mediaJogador,
            mediaIdeal,
            ordemEscolhida: fila.map(p => p.nome).join(","),
            tempoSegundos
        });
    }
}

function reiniciar() {
    location.reload();
}

let fila = [];

let tempoP1 = Math.floor(Math.random() * 20) + 1;
let tempoP2 = Math.floor(Math.random() * 20) + 1;
let tempoP3 = Math.floor(Math.random() * 20) + 1;
let tempoP4 = Math.floor(Math.random() * 20) + 1;

window.onload = function () {

    document.getElementById("btnP1").innerHTML =
        `P1 (${tempoP1} ms)`;

    document.getElementById("btnP2").innerHTML =
        `P2 (${tempoP2} ms)`;

    document.getElementById("btnP3").innerHTML =
        `P3 (${tempoP3} ms)`;

    document.getElementById("btnP4").innerHTML =
        `P4 (${tempoP4} ms)`;
};

function adicionar(nome, tempo) {

    const existe = fila.find(p => p.nome === nome);

    if (existe) {
        return;
    }

    fila.push({
        nome: nome,
        tempo: tempo
    });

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

function calcular() {

    if (fila.length !== 4) {
        document.getElementById("resultado").innerHTML =
            " Selecione todos os 4 processos antes de calcular.";
        return;
    }

    let processos = [
        { nome: "P1", tempo: tempoP1 },
        { nome: "P2", tempo: tempoP2 },
        { nome: "P3", tempo: tempoP3 },
        { nome: "P4", tempo: tempoP4 }
    ];

    let ordemIdeal = [...processos]
        .sort((a, b) => a.tempo - b.tempo);

    let mediaJogador = calcularMedia(fila);

    let mediaIdeal = calcularMedia(ordemIdeal);

    let diferenca = mediaJogador - mediaIdeal;

    let nota = Math.max(
        0,
        Math.round(100 - (diferenca * 10))
    );

    let mensagem = "";

    if (diferenca === 0) {
        mensagem = " PERFEITO! Você encontrou a ordem ótima (SJF).";
    }
    else if (diferenca <= 2) {
        mensagem = " Excelente escalonamento!";
    }
    else if (diferenca <= 5) {
        mensagem = " Boa escolha!";
    }
    else {
        mensagem = " Existe uma ordem mais eficiente.";
    }

    let textoIdeal = ordemIdeal
        .map(p => `${p.nome} (${p.tempo}ms)`)
        .join(" → ");

    document.getElementById("resultado").innerHTML = `
        <h3>Resultado</h3>

        <b> Média de espera:</b>
        ${mediaJogador.toFixed(2)} ms

        <br><br>

        <b>Média ideal (SJF):</b>
        ${mediaIdeal.toFixed(2)} ms

        <br><br>

        ${mensagem}

        <br><br>

        <b>Ordem ideal:</b>

        <br>

        ${textoIdeal}
    `;
    document.getElementById("jogarNovamente").style.display = "inline-block";
}

function reiniciar() {
    location.reload();
}
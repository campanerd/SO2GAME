const paginasPossiveis = ["A", "B", "C", "D", 'E'];
let filaFIFO = [];
let filaPaginas = [];

for (let i = 0; i < 15; i++) {
    filaPaginas.push(
        paginasPossiveis[
            Math.floor(Math.random() * paginasPossiveis.length)
        ]
    );
}

let indiceAtual = 0;
let paginaAtual = filaPaginas[indiceAtual];

let quadros = ["", "", ""];

let hits = 0;
let interrupcoes = 0;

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

    document.getElementById("quadro0").innerText = quadros[0];
    document.getElementById("quadro1").innerText = quadros[1];
    document.getElementById("quadro2").innerText = quadros[2];

    document.getElementById("hits").innerText = hits;
    document.getElementById("interrupcoes").innerText = interrupcoes;
}

function proximaPagina() {

    indiceAtual++;

if (indiceAtual >= filaPaginas.length) {

    document.querySelectorAll(".memoria button").forEach(btn => {
        btn.disabled = true;
    });

    mostrarMensagem(`
        <strong>Simulação encerrada!</strong><br><br>

        Hits: ${hits}<br>
        Interrupções: ${interrupcoes}<br><br>

        Quando uma página já estava na memória, ocorreu um <strong>Hit</strong>.<br>
        Quando uma página não estava carregada, ocorreu uma <strong>interrupção (Page Fault)</strong>.
    `);

    return;
}
    paginaAtual = filaPaginas[indiceAtual];

    atualizarFila();
    atualizarTela();
}
function escolherQuadro(indice) {

    const quadroExistente = quadros.indexOf(paginaAtual);

    
    if (quadroExistente !== -1) {

        if (indice !== quadroExistente) {

            mostrarMensagem(
                "⚠ A página já está carregada na memória. Não é necessária uma interrupção."
            );

            return;
        }

        hits++;

        mostrarMensagem(
            "HIT: A página já estava carregada na memória."
        );

        proximaPagina();
        return;
    }

    
    const quadroLivre = quadros.indexOf("");

    if (quadroLivre !== -1) {

        
        if (quadros[indice] !== "") {

            mostrarMensagem(
                "Escolha um quadro livre."
            );

            return;
        }

        interrupcoes++;

        quadros[indice] = paginaAtual;

        
        filaFIFO.push(indice);

        mostrarMensagem(
            `PAGE FAULT: A página ${paginaAtual} foi carregada no Quadro ${indice + 1}.`
        );

        atualizarTela();
        proximaPagina();

        return;
    }

    

    const quadroFIFO = filaFIFO[0];

    if (indice !== quadroFIFO) {

        mostrarMensagem(
            `Utilize o padrão FIFO: Substitua a página mais antiga.`
        );

        return;
    }

    interrupcoes++;

    quadros[indice] = paginaAtual;

    
    filaFIFO.shift();
    filaFIFO.push(indice);

    mostrarMensagem(
        `PAGE FAULT: A página ${paginaAtual} substituiu a página mais antiga (FIFO).`
    );

    atualizarTela();
    proximaPagina();
}

function mostrarMensagem(texto) {
    document.getElementById("mensagem").innerHTML = texto;
}

window.onload = function () {

    atualizarFila();
    atualizarTela();
};
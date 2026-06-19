import { db } from "./config.js";
import {
    ref,
    push,
    get,
    set
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-database.js";

export async function salvarPartida(usuario, jogo, pontuacao, dadosExtras) {
    await push(ref(db, "partidas"), {
        userId: usuario.uid,
        nomeUsuario: usuario.displayName,
        foto: usuario.photoURL,
        jogo,
        pontuacao,
        criadoEm: Date.now(),
        ...dadosExtras
    });

    const sufixo = jogo === "sjf" ? "Sjf" : "Fifo";
    const campoMelhor = `melhor${sufixo}`;
    const campoVezes = `vezes${sufixo}`;
    const campoTempo = `tempo${sufixo}`;
    const base = `usuarios/${usuario.uid}`;

    // Conta quantas vezes o usuário jogou este simulador.
    const vezesSnap = await get(ref(db, `${base}/${campoVezes}`));
    await set(ref(db, `${base}/${campoVezes}`), (vezesSnap.val() ?? 0) + 1);

    // Guarda o tempo da MELHOR partida:
    // - bateu o recorde: registra a nova pontuação e o tempo dessa partida;
    // - empatou o recorde, porém mais rápido: melhora apenas o tempo.
    const melhorSnap = await get(ref(db, `${base}/${campoMelhor}`));
    const tempoSnap = await get(ref(db, `${base}/${campoTempo}`));
    const melhorAtual = melhorSnap.val() ?? -1;
    const tempoAtual = tempoSnap.val();
    const tempo = dadosExtras?.tempoSegundos;

    if (pontuacao > melhorAtual) {
        await set(ref(db, `${base}/${campoMelhor}`), pontuacao);
        if (tempo != null) await set(ref(db, `${base}/${campoTempo}`), tempo);
    } else if (pontuacao === melhorAtual && tempo != null && (tempoAtual == null || tempo < tempoAtual)) {
        await set(ref(db, `${base}/${campoTempo}`), tempo);
    }
}

export async function buscarRanking(jogo, quantidade = 10) {
    const sufixo = jogo === "sjf" ? "Sjf" : "Fifo";
    const campo = `melhor${sufixo}`;
    const campoTempo = `tempo${sufixo}`;
    const campoVezes = `vezes${sufixo}`;
    const snapshot = await get(ref(db, "usuarios"));

    if (!snapshot.exists()) return [];

    const resultados = [];
    snapshot.forEach(child => {
        const val = child.val();
        if (val[campo]) {
            resultados.push({ id: child.key, ...val });
        }
    });

    // Critério do campeão: maior pontuação; empate → menor tempo; depois → menos tentativas.
    return resultados
        .sort((a, b) => {
            const porPontuacao = (b[campo] ?? 0) - (a[campo] ?? 0);
            if (porPontuacao !== 0) return porPontuacao;

            const tempoA = a[campoTempo] ?? Infinity;
            const tempoB = b[campoTempo] ?? Infinity;
            if (tempoA !== tempoB) return tempoA - tempoB;

            return (a[campoVezes] ?? Infinity) - (b[campoVezes] ?? Infinity);
        })
        .slice(0, quantidade);
}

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

    const campo = jogo === "sjf" ? "melhorSjf" : "melhorFifo";
    const userSnap = await get(ref(db, `usuarios/${usuario.uid}/${campo}`));
    const melhorAtual = userSnap.val() ?? 0;

    if (pontuacao > melhorAtual) {
        await set(ref(db, `usuarios/${usuario.uid}/${campo}`), pontuacao);
    }
}

export async function buscarRanking(jogo, quantidade = 10) {
    const campo = jogo === "sjf" ? "melhorSjf" : "melhorFifo";
    const snapshot = await get(ref(db, "usuarios"));

    if (!snapshot.exists()) return [];

    const resultados = [];
    snapshot.forEach(child => {
        const val = child.val();
        if (val[campo]) {
            resultados.push({ id: child.key, ...val });
        }
    });

    return resultados
        .sort((a, b) => (b[campo] ?? 0) - (a[campo] ?? 0))
        .slice(0, quantidade);
}

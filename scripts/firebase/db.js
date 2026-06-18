import { db } from "./config.js";
import {
    collection,
    addDoc,
    query,
    where,
    orderBy,
    limit,
    getDocs,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

export async function salvarPartida(usuario, jogo, pontuacao, dadosExtras) {
    return addDoc(collection(db, "partidas"), {
        userId: usuario.uid,
        nomeUsuario: usuario.displayName,
        jogo,
        pontuacao,
        criadoEm: serverTimestamp(),
        ...dadosExtras
    });
}

export async function buscarRanking(jogo, quantidade = 10) {
    const q = query(
        collection(db, "partidas"),
        where("jogo", "==", jogo),
        orderBy("pontuacao", "desc"),
        limit(quantidade)
    );

    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
}

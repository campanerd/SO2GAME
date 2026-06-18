import { auth, db } from "./config.js";
import {
    GoogleAuthProvider,
    signInWithPopup,
    signOut,
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { ref, update } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-database.js";

const provider = new GoogleAuthProvider();

async function salvarDadosUsuario(usuario) {
    await update(ref(db, `usuarios/${usuario.uid}`), {
        nome: usuario.displayName,
        email: usuario.email,
        foto: usuario.photoURL,
        criadoEm: Date.now()
    });
}

export async function login() {
    const resultado = await signInWithPopup(auth, provider);
    salvarDadosUsuario(resultado.user).catch(e => console.error("Erro ao salvar usuário:", e));
    return resultado.user;
}

export function logout() {
    return signOut(auth);
}

export function onUsuarioMudou(callback) {
    return onAuthStateChanged(auth, callback);
}

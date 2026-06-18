import { auth, db } from "./config.js";
import {
    GoogleAuthProvider,
    signInWithPopup,
    signOut,
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { doc, setDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const provider = new GoogleAuthProvider();

export async function login() {
    const resultado = await signInWithPopup(auth, provider);
    const usuario = resultado.user;

    await setDoc(doc(db, "usuarios", usuario.uid), {
        nome: usuario.displayName,
        email: usuario.email,
        foto: usuario.photoURL,
        criadoEm: serverTimestamp()
    }, { merge: true });

    return usuario;
}

export function logout() {
    return signOut(auth);
}

export function onUsuarioMudou(callback) {
    return onAuthStateChanged(auth, callback);
}

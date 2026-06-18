import { onUsuarioMudou, logout } from "./firebase/auth.js";

export function protegerPagina(onPronto) {
    onUsuarioMudou(usuario => {
        if (!usuario) {
            window.location.href = "./index.html";
            return;
        }
        window.usuarioAtual = usuario;
        injetarAuthBar(usuario);
        if (onPronto) onPronto(usuario);
    });
}

function injetarAuthBar(usuario) {
    const bar = document.createElement("div");
    bar.className = "auth-bar";
    bar.innerHTML = `
        <img src="${usuario.photoURL}" class="avatar" alt="${usuario.displayName}">
        <span class="auth-nome">${usuario.displayName}</span>
        <a href="./ranking.html" class="auth-link">Ranking</a>
        <button id="btn-logout">Sair</button>
    `;
    document.body.insertBefore(bar, document.body.firstChild);
    document.getElementById("btn-logout").addEventListener("click", async () => {
        await logout();
        window.location.href = "./index.html";
    });
}

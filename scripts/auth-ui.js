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

    const avatar = document.createElement("img");
    avatar.className = "avatar";
    avatar.src = usuario.photoURL ?? "";
    avatar.alt = usuario.displayName ?? "";

    const nome = document.createElement("span");
    nome.className = "auth-nome";
    nome.textContent = usuario.displayName ?? "";

    const link = document.createElement("a");
    link.className = "auth-link";
    link.href = "./ranking.html";
    link.textContent = "Ranking";

    const btnSair = document.createElement("button");
    btnSair.id = "btn-logout";
    btnSair.textContent = "Sair";
    btnSair.addEventListener("click", async () => {
        await logout();
        window.location.href = "./index.html";
    });

    bar.append(avatar, nome, link, btnSair);
    document.body.insertBefore(bar, document.body.firstChild);
}

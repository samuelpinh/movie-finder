const resultados = document.getElementById("resultados");
const mensagem = document.getElementById("mensagem");

const modal = document.getElementById("modal");
const detalhes = document.getElementById("detalhes");

function mostrarMensagem(texto) {
    mensagem.textContent = texto;
}

function limparResultados() {
    resultados.innerHTML = "";
}

function mostrarLoading() {
    mostrarMensagem("⏳ Carregando...");
}

function mostrarErro() {
    mostrarMensagem("❌ Erro ao conectar com a API.");
}

function mostrarSemResultados() {
    mostrarMensagem("❌ Nenhum resultado encontrado.");
}

function mostrarFilmes(lista) {
    resultados.innerHTML = "";

    const favoritos = pegarFavoritos();

    lista.forEach(filme => {
        const poster =
            filme.Poster !== "N/A"
                ? filme.Poster
                : "https://via.placeholder.com/300x450?text=Sem+Poster";

        const favorito = favoritos.some(
            item => item.imdbID === filme.imdbID
        );

        const card = document.createElement("article");

        card.className = "card";

        card.innerHTML = `
            <img src="${poster}" alt="${filme.Title}">

            <div class="info">
                <h3>${filme.Title}</h3>

                <p>${filme.Year}</p>

                <p class="nota">
                    ⭐ ${filme.imdbRating || "N/A"}
                </p>

                <button class="favorito">
                    ${favorito ? "❤️ Favoritado" : "♡ Favoritar"}
                </button>
            </div>
        `;

        card.addEventListener("click", async () => {
            try {
                mostrarMensagem("⏳ Carregando detalhes...");

                const completo =
                    await buscarDetalhes(filme.imdbID);

                abrirModal(completo);

                mostrarMensagem("");
            } catch {
                mostrarMensagem("❌ Erro ao carregar detalhes.");
            }
        });

        card.querySelector(".favorito").addEventListener(
            "click",
            evento => {
                evento.stopPropagation();

                alternarFavorito(filme);

                mostrarFilmes(lista);
            }
        );

        resultados.appendChild(card);
    });
}

function abrirModal(filme) {
    const poster =
        filme.Poster !== "N/A"
            ? filme.Poster
            : "https://via.placeholder.com/300x450?text=Sem+Poster";

    modal.classList.add("abrir");

    detalhes.innerHTML = `
        <div class="detalhes">

            <img src="${poster}" alt="${filme.Title}">

            <div>
                <h2>${filme.Title}</h2>

                <p><b>Sinopse:</b> ${filme.Plot || "Não disponível."}</p>

                <p><b>Ano:</b> ${filme.Year || "N/A"}</p>

                <p><b>Gênero:</b> ${filme.Genre || "N/A"}</p>

                <p><b>Duração:</b> ${filme.Runtime || "N/A"}</p>

                <p>
                    <b>Nota:</b>
                    <span class="nota">
                        ⭐ ${filme.imdbRating || "N/A"}
                    </span>
                </p>

                <p><b>Diretor:</b> ${filme.Director || "N/A"}</p>

                <p><b>Elenco:</b> ${filme.Actors || "N/A"}</p>
            </div>

        </div>
    `;
}

document.getElementById("fechar").addEventListener(
    "click",
    () => {
        modal.classList.remove("abrir");
    }
);
function mostrarInicio(lista, id) {
    const elemento = document.getElementById(id);

    elemento.innerHTML = "";

    lista.forEach(filme => {
        const poster =
            filme.Poster !== "N/A"
                ? filme.Poster
                : "https://via.placeholder.com/300x450?text=Sem+Poster";

        const card = document.createElement("article");

        card.className = "card";

        card.innerHTML = `
            <img src="${poster}" alt="${filme.Title}">

            <div class="info">
                <h3>${filme.Title}</h3>
                <p>${filme.Year}</p>

                <button class="favorito">
                    ${ehFavorito(filme.imdbID)
                        ? "❤️ Favoritado"
                        : "♡ Favoritar"}
                </button>
            </div>
        `;

        card.addEventListener("click", async () => {
            const completo =
                await buscarDetalhes(filme.imdbID);

            abrirModal(completo);
        });

        card.querySelector(".favorito").addEventListener("click", evento => {
            evento.stopPropagation();

            alternarFavorito(filme);

            mostrarInicio(lista, id);
        });

        elemento.appendChild(card);
    });
}
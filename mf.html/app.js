const pesquisa = document.getElementById("pesquisa");
const buscar = document.getElementById("buscar");
const inicio = document.getElementById("inicio");

const filtroAno = document.getElementById("ano");
const filtroNota = document.getElementById("nota");

let tipo = "movie";
let resultadosAtuais = [];

async function pesquisar() {
    const titulo = pesquisa.value.trim();

    if (!titulo) {
        mostrarMensagem("Digite um título.");
        return;
    }

    inicio.style.display = "none";
    limparResultados();
    mostrarLoading();

    try {
        resultadosAtuais = await buscarAPI(titulo, tipo);

        if (!resultadosAtuais.length) {
            mostrarSemResultados();
            return;
        }

        aplicarFiltros();

    } catch (erro) {
        console.error(erro);
        mostrarErro();
    }
}

function aplicarFiltros() {
    let lista = [...resultadosAtuais];

    const ano = filtroAno.value;
    const nota = Number(filtroNota.value);

    if (ano) {
        lista = lista.filter(
            filme => filme.Year === ano
        );
    }

    /*
       A busca da OMDb retorna a nota somente
       em detalhes, então resultados sem nota
       não são eliminados por esse filtro.
    */
    if (nota) {
        lista = lista.filter(
            filme => Number(filme.imdbRating) >= nota
        );
    }

    if (!lista.length) {
        limparResultados();
        mostrarMensagem("❌ Nenhum resultado encontrado.");
        return;
    }

    mostrarMensagem("");
    mostrarFilmes(lista);
}

buscar.addEventListener("click", pesquisar);

pesquisa.addEventListener("keydown", evento => {
    if (evento.key === "Enter") {
        pesquisar();
    }
});

document.querySelectorAll(".filtro").forEach(botao => {
    botao.addEventListener("click", () => {

        document.querySelectorAll(".filtro")
            .forEach(b => b.classList.remove("ativo"));

        botao.classList.add("ativo");

        tipo = botao.dataset.tipo;

        if (tipo === "favorite") {
            inicio.style.display = "none";
            limparResultados();

            const favoritos = pegarFavoritos();

            if (!favoritos.length) {
                mostrarMensagem("❤️ Nenhum favorito salvo.");
                return;
            }

            mostrarMensagem("");
            mostrarFilmes(favoritos);

        } else if (pesquisa.value.trim()) {
            pesquisar();

        } else {
            inicio.style.display = "block";
            limparResultados();
            mostrarMensagem("");
        }
    });
});

async function carregarInicio() {
    try {
        const filmes = [
            "Inception",
            "Interstellar",
            "Avengers",
            "Titanic",
            "Joker",
            "Avatar",
            "Batman",
            "Gladiator",
            "Frozen",
            "Matrix"
        ];

        const series = [
            "Breaking Bad",
            "Stranger Things",
            "The Boys",
            "Wednesday",
            "Dark",
            "The Office",
            "Lost",
            "Dexter",
            "Friends",
            "Loki"
        ];

        // Embaralha os títulos
        filmes.sort(() => Math.random() - 0.5);
        series.sort(() => Math.random() - 0.5);

        let listaFilmes = [];
        let listaSeries = [];

        // Pega 5 filmes aleatórios
        for (const titulo of filmes.slice(0, 5)) {
            const resultado = await buscarAPI(titulo, "movie");

            if (resultado.length) {
                listaFilmes.push(resultado[0]);
            }
        }

        // Pega 5 séries aleatórias
        for (const titulo of series.slice(0, 5)) {
            const resultado = await buscarAPI(titulo, "series");

            if (resultado.length) {
                listaSeries.push(resultado[0]);
            }
        }

        mostrarInicio(listaFilmes, "filmesInicio");
        mostrarInicio(listaSeries, "seriesInicio");

    } catch (erro) {
        console.error(erro);
        mostrarMensagem("❌ Erro ao carregar a página.");
    }
}

carregarInicio();
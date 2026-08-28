const API_KEY = "de7fda6e";
const API_URL = "https://www.omdbapi.com/";

async function buscarAPI(titulo, tipo = "") {
    const url =
        `${API_URL}?apikey=${API_KEY}&s=${encodeURIComponent(titulo)}&type=${tipo}`;

    const resposta = await fetch(url);

    if (!resposta.ok) {
        throw new Error("Erro na conexão com a API.");
    }

    const dados = await resposta.json();

    if (dados.Response === "False") {
        return [];
    }

    return dados.Search || [];
}

async function buscarDetalhes(id) {
    const url =
        `${API_URL}?apikey=${API_KEY}&i=${id}&plot=full`;

    const resposta = await fetch(url);

    if (!resposta.ok) {
        throw new Error("Erro ao buscar detalhes.");
    }

    return await resposta.json();
}
function pegarFavoritos() {
    return JSON.parse(localStorage.getItem("favoritos")) || [];
}

function salvarFavoritos(favoritos) {
    localStorage.setItem(
        "favoritos",
        JSON.stringify(favoritos)
    );
}

function alternarFavorito(filme) {
    let favoritos = pegarFavoritos();

    const existe = favoritos.some(
        item => item.imdbID === filme.imdbID
    );

    if (existe) {
        favoritos = favoritos.filter(
            item => item.imdbID !== filme.imdbID
        );
    } else {
        favoritos.push(filme);
    }

    salvarFavoritos(favoritos);

    return favoritos;
}

function ehFavorito(id) {
    return pegarFavoritos().some(
        filme => filme.imdbID === id
    );
}
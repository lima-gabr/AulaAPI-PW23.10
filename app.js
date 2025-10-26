// ===== CONFIGURAÇÃO INICIAL =====
// API OMDb
const CHAVE_API_OMDB = "76ae7489";
const URL_BASE_OMDB = "https://www.omdbapi.com/";

// API TMDB
const CHAVE_API_TMDB = "f5c113342bdc32672e5cef0a247190fe";
const URL_BASE_TMDB = "https://api.themoviedb.org/3";
const URL_IMAGEM_TMDB = "https://image.tmdb.org/t/p/w500";

// ===== CONEXÃO COM O HTML =====
const campoBusca = document.getElementById("campo-busca");
const listaResultados = document.getElementById("lista-resultados");
const mensagemStatus = document.getElementById("mensagem-status");

// Conexão com o Modal (NOVO)
const modalContainer = document.getElementById("modal-container");
const modalConteudo = document.getElementById("modal-conteudo");

// ===== VARIÁVEIS DE CONTROLE =====
let termoBusca = "";
let paginaAtual = 1;

// ===== FUNÇÕES DE BUSCA (OMDb) =====
function buscarFilmes() {
  termoBusca = campoBusca.value.trim();
  paginaAtual = 1;
  pesquisarFilmes();
}

function proximaPagina() {
  paginaAtual++;
  pesquisarFilmes();
}

function paginaAnterior() {
  if (paginaAtual > 1) {
    paginaAtual--;
    pesquisarFilmes();
  }
}

async function pesquisarFilmes() {
  listaResultados.innerHTML = "";
  if (!termoBusca) {
    mensagemStatus.textContent = "Digite o nome de um filme para pesquisar.";
    return;
  }

  mensagemStatus.textContent = "🔄 Buscando filmes, aguarde...";

  try {
    const url = `${URL_BASE_OMDB}?apikey=${CHAVE_API_OMDB}&s=${encodeURIComponent(termoBusca)}&page=${paginaAtual}`;
    const resposta = await fetch(url);
    const dados = await resposta.json();

    if (dados.Response === "False") {
      mensagemStatus.textContent = "Nenhum resultado encontrado.";
      return;
    }

    exibirFilmes(dados.Search);
    mensagemStatus.textContent = `Página ${paginaAtual} — mostrando resultados para "${termoBusca}"`;

  } catch (erro) {
    console.error(erro);
    mensagemStatus.textContent = "❌ Erro ao buscar dados. Verifique sua conexão.";
  }
}

// ===== FUNÇÃO PARA MOSTRAR FILMES =====
function exibirFilmes(filmes) {
  filmes.forEach(filme => {
    const div = document.createElement("div");
    div.classList.add("card");

    // Adiciona o evento de clique para abrir detalhes (NOVO)
    div.setAttribute("onclick", `abrirModalDetalhes('${filme.imdbID}')`);

    const poster = filme.Poster !== "N/A"
      ? filme.Poster
      : "https://via.placeholder.com/300x450?text=Sem+Poster";

    div.innerHTML = `
      <img src="${poster}" alt="Pôster do filme ${filme.Title}">
      <h3>${filme.Title}</h3>
      <p>Ano: ${filme.Year}</p>
    `;
    listaResultados.appendChild(div);
  });
}


// ===== SEÇÃO DO MODAL (NOVA) =====

// Função chamada pelo card para iniciar a busca na TMDB
async function abrirModalDetalhes(imdbID) {
  if (CHAVE_API_TMDB != "f5c113342bdc32672e5cef0a247190fe")
    {
      modalConteudo.innerHTML = "<h2>Erro</h2><p>Chave da API TMDB não configurada no app.js.</p>";
      modalContainer.classList.add("visivel");
      return;
    }

    // Mostra o modal com mensagem de "Carregando"
    modalContainer.classList.add("visivel");
    modalConteudo.innerHTML = "<p>🔄 Carregando detalhes, aguarde...</p>";

    try {
      // Etapa 1: Usar o imdbID para achar o ID interno da TMDB
      const urlFind = `${URL_BASE_TMDB}/find/${imdbID}?api_key=${CHAVE_API_TMDB}&external_source=imdb_id`;
      const respostaFind = await fetch(urlFind);
      const dadosFind = await respostaFind.json();

      if (dadosFind.movie_results.length === 0) {
        modalConteudo.innerHTML = "<p>❌ Detalhes não encontrados nesta API.</p>";
        return;
      }

      const tmdbID = dadosFind.movie_results[0].id;

      // Etapa 2: Usar o ID da TMDB para buscar os detalhes completos
      // Usamos "append_to_response=credits" para incluir o elenco (atores)
      const urlDetails = `${URL_BASE_TMDB}/movie/${tmdbID}?api_key=${CHAVE_API_TMDB}&language=pt-BR&append_to_response=credits`;
      const respostaDetails = await fetch(urlDetails);
      const filme = await respostaDetails.json();

      // Etapa 3: Exibir os detalhes no modal
      exibirDetalhes(filme);

    } catch (erro) {
      console.error(erro);
      modalConteudo.innerHTML = "<p>❌ Erro ao buscar detalhes. Verifique sua conexão.</p>";
    }
  }

  // Função que constrói o HTML dos detalhes dentro do modal
  function exibirDetalhes(filme) {
    const poster = filme.poster_path
      ? `${URL_IMAGEM_TMDB}${filme.poster_path}`
      : "https://via.placeholder.com/250x375?text=Sem+Poster";

    // Formata os gêneros
    const generos = filme.genres.map(g => `<span class="genero-tag">${g.name}</span>`).join("");

    // Formata o elenco (pega os 5 primeiros atores)
    const atores = filme.credits.cast.slice(0, 5)
      .map(ator => `<li>${ator.name} (como ${ator.character})</li>`)
      .join("");

    modalConteudo.innerHTML = `
    <div class="modal-poster">
     <img src="${poster}" alt="Pôster do filme ${filme.title}">
    </div>

    <div class="modal-info">
      <h2>${filme.title}</h2>
      <p>${filme.overview || "Sinopse não disponível."}</p>

      <strong>Gêneros:</strong>
      <div class="generos">${generos || "N/A"}
      </div>
 
      <strong>Principais Atores:</strong>
      <ul class="elenco-lista">${atores || "N/A"}</ul>
    </div>
 `;
  }

  // Função para fechar o modal
  function fecharModal() {
    modalContainer.classList.remove("visivel");
    modalConteudo.innerHTML = ""; 
  }

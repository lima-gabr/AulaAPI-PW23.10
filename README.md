Dando continuidade ao exercício iniciado em sala de aula, o projeto foi ampliado para consumir uma segunda API pública, a TMDB (The Movie Database), com o objetivo de buscar e exibir informações complementares dos filmes.

Funcionalidade Adicionada:
Ao clicar em qualquer card de filme retornado pela busca inicial (OMDb), o usuário agora ativa uma janela modal que exibe detalhes adicionais sobre o título selecionado.

Detalhes da Implementação

Modal (HTML/CSS):

- Foi adicionada a estrutura HTML (<div id="modal-container">...</div>) no index.html para servir como a janela pop-up.

- Novos estilos foram criados no estilos.css para formatar o modal (fundo escuro, layout interno, pôster e informações) e para controlá-lo (exibir/ocultar).


Integração da Nova API (JavaScript):

- O app.js foi atualizado para integrar a API da TMDB.

  - Quando um card de filme é clicado, o imdbID (fornecido pela OMDb) é usado para fazer uma chamada à API TMDB.

  - Essa nova chamada busca detalhes ricos, como sinopse, gêneros e a lista de elenco (atores).

  - O JavaScript preenche dinamicamente o modal com essas informações e o torna visível para o usuário.

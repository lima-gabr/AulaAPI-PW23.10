const express = require('express');
const app = express();
app.use(express.json());

let produtos = [
    { id: 1, nome: 'Teclado', preco: 100 },
    { id: 2, nome: 'Mouse', preco: 50 }
];

app.get('/', (req, res) => {
    res.status(200).send('API NO AR');
});

app.listen(3000, () => console.log('API rodando na porta 3000'));

app.get('/produtos', (req, res) => {
    res.status(200).json(produtos);
});

app.get('/produtos/:id', (req, res) => {
  const id = Number(req.params.id);
  const produto = produtos.find(p => p.id === id);
  if (!produto) return res.status(404).json({ erro: 'Produto não encontrado' });
  res.status(200).json(produto);
});


app.post('/produtos', (req, res) => {
    const novoProduto = req.body;
    produtos.push(novoProduto);
    res.status(201).json(novoProduto);
});

app.put('/produtos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const produtoAtualizado = req.body;
    let produtoEncontrado = false;
    produtos = produtos.map(produto => {
        if (produto.id === id) {
            produtoEncontrado = true;
            return produtoAtualizado;
        }
        return produto;
    });
    if (produtoEncontrado) {
        res.status(200).json(produtoAtualizado);
    } else {
        res.status(404).send('Produto não encontrado');
    };
});

app.delete('/produtos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const tamanhoInicial = produtos.length;
    produtos = produtos.filter(produto => produto.id !== id);
    if (produtos.length < tamanhoInicial) {
        res.status(204).send();
    } else {
        res.status(404).send('Produto não encontrado');
    }
});
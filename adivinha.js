const express = require('express');
const app = express();

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));

const numeroSecreto = Math.floor(Math.random() * 100) + 1;

app.get('/', (req, res) => {
    res.render('index', { mensagem: null, palpite: null });
});

app.post('/', (req, res) => {
    const palpite = parseInt(req.body.palpite);
    let mensagem = '';

    if (palpite > numeroSecreto) {
        mensagem = 'Muito alto! Tente um número menor.';
    } else if (palpite < numeroSecreto) {
        mensagem = 'Muito baixo! Tente um número maior.';
    } else {
        mensagem = 'Parabéns! Você acertou o número!';
    }

    res.render('index', { mensagem, palpite });
});

app.listen(3000, () => {
    console.log('Servidor rodando em http://localhost:3000');
});
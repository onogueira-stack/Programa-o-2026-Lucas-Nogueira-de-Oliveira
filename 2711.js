const express = require('express');
const app = express();
const PORT = 3000;

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.render('index');
});

app.post('/enviar', (req, res) => {
    const { nomezinho, sobrenome } = req.body;

    res.render('resposta', {
        nome: nomezinho,
        sobrenome: sobrenome
    });
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
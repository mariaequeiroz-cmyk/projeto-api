import express from 'express';
import dotenv from 'dotenv';

// Importando as rotas das subpastas
import livroRoutes from './src/routes/livroRoutes.js';
import autorRoutes from './src/routes/autorRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// 🔴 ATENÇÃO: Essa é a rota que faz o http://localhost:3000/ funcionar!
app.get('/', (req, res) => {
    res.send("<h1>API da Biblioteca funcionando com sucesso!</h1>");
});

// Rotas secundárias
app.use('/livros', livroRoutes);
app.use('/autores', autorRoutes);

app.listen(PORT, () => {
    console.log(`Servidor rodando com sucesso na porta ${PORT}`);
});
// Atividade: criar rotas de vagas e post, deixei o exemplo do painel para lembrar que post deve ser com usuario autenticado com JWT
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import db from './models/index.js'; 
import { autenticar, somenteAdmin } from './middleware/auth.js';
import * as authController from './controllers/authController.js';
import * as postController from './controllers/postController.js';
import * as vagaController from './controllers/vagaController.js';
const app = express();
app.use(cors());
app.use(express.json());

dotenv.config();

app.post('/registrar', 
  authController.registrar);

app.post('/login', authController.login);

app.get('/painel', autenticar, (req, res) => {
  res.send(`Olá, ${req.usuario.nome}. Seu cargo é: ${req.usuario.cargo}`);
});

app.post('/posts', autenticar, postController.criarPost);
app.get('/posts', postController.listarPosts);
app.put('/posts/:id/curtir', postController.curtirPost);

app.get('/vagas', vagaController.listarVagas);

const PORT = process.env.PORT || 5000;

db.sequelize.sync().then(() => {
  app.listen(PORT, () => console.log(`Servidor da clínica rodando na porta ${PORT}`));
})
.catch(err => console.log('Error: ' + err));

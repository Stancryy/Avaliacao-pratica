
import db from '../models/index.js'; // Import the main db object
import jwt from 'jsonwebtoken';

const { User } = db; // Destructure User from the default export db object

// Rota de registro de novo usuário
export const registrar = async (req, res) => {
  try {
    const { nome, idade, email, senha } = req.body;

    if (!nome || !email || !senha) {
      return res.status(400).json({ erro: 'Preencha todos os campos obrigatórios (nome, email, senha)' });
    }

    // Cria e salva o usuário no banco
    const novoUsuario = await User.create({ nome, idade: Number(idade) || 0, email, senha });

    res.status(201).json({
      mensagem: 'Usuário criado com sucesso',
      usuario: novoUsuario
    });
  } catch (err) {
    const detalhe = err.errors ? err.errors.map(e => e.message).join(', ') : err.message;
    const mensagemFinal = (detalhe.includes('email must be unique') || detalhe.includes('unique')) 
      ? 'Este e-mail já está cadastrado' 
      : detalhe;

    res.status(400).json({
      erro: 'Erro ao criar usuário',
      detalhes: mensagemFinal
    });
  }
};

// Rota de login
export const login = async (req, res) => {
  try {
    const { email, senha } = req.body;

    // Busca usuário pelo e-mail
    const usuario = await User.findOne({ where: { email } });

    // Verifica se encontrou e compara senha
    if (!usuario || senha != usuario.senha) {
      return res.status(401).json({ erro: 'Credenciais inválidas' });
    }

    // Cria token JWT com ID e nome
    const token = jwt.sign({
      id: usuario.id,
      nome: usuario.nome,
    }, process.env.JWT_SECRET);

    // Retorna mensagem de sucesso e o token
    res.json({
      mensagem: 'Login bem-sucedido',
      token
    });
  } catch (err) {
    res.status(500).json({ erro: 'Erro interno no servidor' });
  }
};
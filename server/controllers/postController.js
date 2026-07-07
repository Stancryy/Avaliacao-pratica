//Atividade: gerar controlador de post para requisições web e persistir banco

import db from '../models/index.js';

const { Post, User } = db;

export const criarPost = async (req, res) => {
  try {
    const { titulo, texto } = req.body;
    const userID = req.usuario.id;
    
    const novoPost = await Post.create({
      titulo: titulo,
      texto: texto,
      curtidas: 0,
      minhaCurtida: false,
      userID: userID
    });

    console.log("post criado: ", novoPost);
    res.status(201).json(novoPost);
  } catch (err) {
    console.log("erro ao criar post: ", err);
    res.status(400).json({ erro: 'Erro ao criar post', detalhes: err.message });
  }
};

export const listarPosts = async (req, res) => {
  try {
    const posts = await Post.findAll({
      include: [{ model: User, as: 'autor', attributes: ['nome'] }],
      order: [['createdAt', 'DESC']]
    });
    
    console.log("posts encontrados: ", posts.length);
    res.json(posts);
  } catch (err) {
    console.log("erro ao listar posts: ", err);
    res.status(500).json({ erro: 'Erro ao buscar posts' });
  }
};

export const curtirPost = async (req, res) => {
  try {
    const { id } = req.params;
    const post = await Post.findByPk(id);
    
    if (!post) {
      return res.status(404).json({ erro: 'Post não encontrado' });
    }

    if (post.minhaCurtida === true) {
      return res.status(400).json({ erro: 'Voce ja curtiu esse post' });
    }

    post.curtidas = post.curtidas + 1;
    post.minhaCurtida = true;
    await post.save();

    console.log("post curtido: ", post.id);
    res.json(post);
  } catch (err) {
    console.log("erro ao curtir: ", err);
    res.status(500).json({ erro: 'Erro ao curtir post' });
  }
};
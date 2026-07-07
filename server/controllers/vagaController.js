//Atividade: gerar controlador de vaga para ler banco e disponibilizar JSON na API

import db from '../models/index.js';

const { Vaga } = db;

export const listarVagas = async (req, res) => {
  try {
    const vagas = await Vaga.findAll();
    console.log("vagas encontradas: ", vagas.length);
    res.json(vagas);
  } catch (err) {
    console.log("erro ao buscar vagas: ", err);
    res.status(500).json({ erro: 'Erro ao buscar vagas' });
  }
};
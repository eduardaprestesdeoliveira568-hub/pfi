const express = require('express');
const router = express.Router();
const conexao = require('../config/db');

// ====================
// CADASTRO DE USUÁRIO
// ====================
router.post('/', (req, res) => {
  const { nome, telefone, email, senha } = req.body;

  if (!nome || !telefone || !email || !senha) {
    return res.status(400).json({ erro: 'Preencha todos os campos!' });
  }

  // Limpa espaços e normaliza email
  const emailClean = email.trim().toLowerCase();
  const telefoneClean = telefone.trim();

  // Verifica se o e-mail ou telefone já existem
  const checkSql = 'SELECT * FROM usuario WHERE email = ? OR telefone = ?';
  conexao.query(checkSql, [emailClean, telefoneClean], (err, results) => {
    if (err) {
      console.error('Erro ao verificar duplicidade:', err);
      return res.status(500).json({ erro: 'Erro no servidor.' });
    }

    if (results.length > 0) {
      return res.status(409).json({ erro: 'E-mail ou telefone já cadastrado!' });
    }

    // Insere novo usuário
    const insertSql = 'INSERT INTO usuario (nome, telefone, email, senha) VALUES (?, ?, ?, ?)';
    conexao.query(insertSql, [nome, telefoneClean, emailClean, senha], (err, result) => {
      if (err) {
        console.error('Erro ao inserir usuário:', err);
        return res.status(500).json({ erro: 'Erro ao cadastrar usuário.' });
      }

      res.status(201).json({ mensagem: 'Usuário cadastrado com sucesso!', id: result.insertId });
    });
  });
});

// ====================
// LOGIN DE USUÁRIO
// ====================
router.post('/login', (req, res) => {
  let { email, senha } = req.body;

  if (!email || !senha) {
    return res.status(400).json({ erro: 'Preencha e-mail e senha!' });
  }

  // Limpa espaços e normaliza email
  const emailClean = email.trim().toLowerCase();
  const senhaClean = senha.trim();

  // Consulta usuário no banco
  const sql = 'SELECT * FROM usuario WHERE LOWER(email) = ? AND senha = ?';
  conexao.query(sql, [emailClean, senhaClean], (err, results) => {
    if (err) {
      console.error('Erro ao verificar login:', err);
      return res.status(500).json({ erro: 'Erro no servidor.' });
    }

    if (results.length === 0) {
      return res.status(401).json({ erro: 'E-mail ou senha incorretos!' });
    }

    // Login bem-sucedido
    res.status(200).json({
      mensagem: 'Login realizado com sucesso!',
      usuario: {
        id: results[0].id,
        nome: results[0].nome,
        email: results[0].email
      }
    });
  });
});

module.exports = router;

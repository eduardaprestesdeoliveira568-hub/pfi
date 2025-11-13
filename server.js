const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const usuariosRoutes = require('./src/routes/usuariosRoutes');

const app = express();
app.use(cors());
app.use(express.json());

// === Servir os arquivos estáticos (HTML, CSS, JS, imagens) ===
app.use(express.static(path.join(__dirname, 'src/public')));
app.use('/css', express.static(path.join(__dirname, 'src/css')));
app.use('/js', express.static(path.join(__dirname, 'src/js')));
app.use('/imagens', express.static(path.join(__dirname, 'src/imagens')));

// === Rotas das páginas ===

// Tela inicial (login)
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'src/public', 'index.html'));
});

// Tela de cadastro
app.get('/telacadastro', (req, res) => {
  res.sendFile(path.join(__dirname, 'src/public', 'telacadastro.html'));
});

// Tela informativa
app.get('/telainformativa', (req, res) => {
  res.sendFile(path.join(__dirname, 'src/public', 'telainformativa.html'));
});

// Tela de exercício superior
app.get('/telaexerciciosuperior', (req, res) => {
  res.sendFile(path.join(__dirname, 'src/public', 'telaexerciciosuperior.html'));
});

// Tela de bem-estar
app.get('/bemestar', (req, res) => {
  res.sendFile(path.join(__dirname, 'src/public', 'bemestar.html'));
});

// 🆕 Tela de exercícios inferiores
app.get('/exercicioinferior', (req, res) => {
  res.sendFile(path.join(__dirname, 'src/public', 'exercicioinferior.html'));
});

// === Rotas da API ===
app.use('/usuarios', usuariosRoutes);

// === Iniciar servidor ===
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});

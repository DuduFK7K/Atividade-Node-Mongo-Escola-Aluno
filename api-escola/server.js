require('dotenv').config();
const dns = require('dns');
try {
    dns.setServers(['8.8.8.8', '8.8.4.4']);
} catch (e) {
    // fallback
}
const express = require('express');
const mongoose = require('mongoose');

const app = express();

// Middleware para JSON
app.use(express.json());

// 🔗 Conexão MongoDB
const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/escola';
mongoose.connect(mongoUri)
    .then(() => console.log('✅ MongoDB conectado'))
    .catch(err => console.log('❌ Erro MongoDB:', err));

// Rotas
const alunosRoutes = require('./routes/alunos');
app.use('/alunos', alunosRoutes);

// Rota base
app.get('/', (req, res) => {
    res.send('API Escola rodando 🚀');
});

// Porta
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
});
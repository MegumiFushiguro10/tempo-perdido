require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

// Importação das rotas
const chatRoutes = require('./routes/chatRoutes');

// 1. Configurações Iniciais do Servidor
const app = express();
app.use(express.json()); 
app.use(cors()); 

// 2. Conectando ao Banco de Dados Nuvem
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('📦 Conectado ao MongoDB Atlas!'))
  .catch((err) => console.error('❌ Erro no banco:', err));

// 3. Apontamento de Rotas
// Toda requisição para /api/chat será repassada para o nosso arquivo de rotas
app.use('/api/chat', chatRoutes);

// 4. Inicialização do Servidor
const PORTA = process.env.PORT || 3000;
app.listen(PORTA, () => {
    console.log(`🚀 Servidor rodando na porta ${PORTA}`);
});
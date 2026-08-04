require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

// 1. Importação das rotas
const chatRoutes = require('./routes/chatRoutes');
const authRoutes = require('./routes/authRoutes'); // 👈 Essa linha avisa que o arquivo existe

// 2. Configurações Iniciais do Servidor
const app = express();
app.use(express.json()); 
app.use(cors()); 

// 3. Conectando ao Banco de Dados Nuvem
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('📦 Conectado ao MongoDB Atlas!'))
  .catch((err) => console.error('❌ Erro no banco:', err));

// 4. Apontamento de Rotas
app.use('/api/chat', chatRoutes);
app.use('/api/auth', authRoutes); // 👈 Essa linha cria o caminho /api/auth no servidor!

// 5. Inicialização do Servidor
const PORTA = process.env.PORT || 3000;
app.listen(PORTA, () => {
    console.log(`🚀 Servidor rodando na porta ${PORTA}`);
});
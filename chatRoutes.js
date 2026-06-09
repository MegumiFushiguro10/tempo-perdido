const express = require('express');
const router = express.Router();
const chatController = require('../controllers/chatController');

// Rota para conversar com o Gemini (POST /api/chat)
router.post('/', chatController.conversarChat);

// NOVA ROTA: Rota para limpar o histórico (DELETE /api/chat/limpar)
router.delete('/limpar', chatController.limparHistorico);

module.exports = router;
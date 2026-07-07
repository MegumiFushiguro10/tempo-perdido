const express = require('express');
const router = express.Router();
const chatController = require('../controllers/chatController');

// Rota principal do Chat
router.post('/', chatController.conversarChat);

// Rota para limpar histórico
router.delete('/limpar', chatController.limparHistorico);

// NOVA ROTA: O Hall da Fama
router.get('/ranking', chatController.obterRanking);

module.exports = router;
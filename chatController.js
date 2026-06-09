const { GoogleGenerativeAI } = require("@google/generative-ai");
const Mensagem = require("../models/Mensagem");

const apiKey = process.env.GEMINI_API_KEY;
const genAI = new GoogleGenerativeAI(apiKey);

async function conversarChat(req, res) {
    try {
        const { pergunta } = req.body;
        if (!pergunta) return res.status(400).json({ erro: "Envie uma pergunta." });

        // 1. Salva a pergunta do usuário no Banco de Dados
        await Mensagem.create({ role: "user", parts: [{ text: pergunta }] });

        // 2. Busca o histórico de conversas no Banco
        const historico = await Mensagem.find()
                                        .select('role parts -_id') 
                                        .sort({ dataHora: 1 })
                                        .limit(20);

        // 3. Inicia o chat do Gemini, enviando o histórico
        const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
        const chat = model.startChat({
            history: historico 
        });

        // 4. Manda a nova pergunta para a IA
        const result = await chat.sendMessage(pergunta);
        const respostaDaIA = result.response.text();

        // 5. Salva a resposta da IA no Banco de Dados
        await Mensagem.create({ role: "model", parts: [{ text: respostaDaIA }] });

        // 6. Devolve a resposta para o Front-end
        return res.status(200).json({ sucesso: true, resposta: respostaDaIA });

    } catch (erro) {
        console.error("❌ Erro:", erro);
        return res.status(500).json({ erro: "Amnésia do servidor. Erro interno." });
    }
}

// NOVA FUNÇÃO: Limpar o histórico de mensagens
async function limparHistorico(req, res) {
    try {
        await Mensagem.deleteMany({}); // Apaga todos os documentos da coleção Mensagem
        return res.status(200).json({ sucesso: true, mensagem: "Histórico de conversa limpo com sucesso, meu aluno!" });
    } catch (erro) {
        console.error("❌ Erro ao limpar histórico:", erro);
        return res.status(500).json({ erro: "Falha na remoção do histórico. Tente novamente!" });
    }
}

// Exporta as funções para serem usadas nas rotas
module.exports = { conversarChat, limparHistorico };
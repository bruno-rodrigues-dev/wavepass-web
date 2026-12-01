import { api } from "./api";

export function enviarMensagem({ pergunta, historico, chatId = null }) {
    return api("/api/wavepass/chat/mensagens", {
        method: "POST",
        body: { pergunta, historico, chatId, historicoDentroDoLimite: true },
    });
}

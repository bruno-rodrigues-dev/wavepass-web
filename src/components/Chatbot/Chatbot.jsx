import { useState, useEffect, useRef } from "react";
import Markdown from "react-markdown";
import "./Chatbot.css";
import mascote from "../../assets/images/mascotes/wave.png";
import { enviarMensagem } from "../../services/chatService";

const nome_agente = "Wave";

const saudacao = {
    id: 0,
    autor: "agente",
    texto: `Olá! Me chamo ${nome_agente}, como posso te ajudar hoje?`,
};

function Chatbot() {
    const [aberto, setAberto] = useState(false);
    const [mensagens, setMensagens] = useState([saudacao]);
    const [texto, setTexto] = useState("");
    const [enviando, setEnviando] = useState(false);
    const [chatId, setChatId] = useState(null);
    const [historico, setHistorico] = useState([]);
    const fimDaLista = useRef(null);

    useEffect(() => {
        fimDaLista.current?.scrollIntoView({ behavior: "smooth" });
    }, [mensagens, enviando, aberto]);

    useEffect(() => {
        function apertarEsc(evento) {
            if (evento.key === "Escape") setAberto(false);
        }
        document.addEventListener("keydown", apertarEsc);
        return () => document.removeEventListener("keydown", apertarEsc);
    }, []);

    async function enviar(evento) {
        evento.preventDefault();
        const pergunta = texto.trim();
        if (!pergunta || enviando) return;

        setMensagens((atual) => [...atual, { id: Date.now(), autor: "usuario", texto: pergunta }]);
        setTexto("");
        setEnviando(true);

        try {
            const dados = await enviarMensagem({ pergunta, historico, chatId });
            setChatId(dados.chatId ?? chatId);
            setHistorico((atual) => [
                ...atual,
                { tipo: "USER", conteudo: pergunta },
                { tipo: "ASSISTANT", conteudo: dados.resposta },
            ].slice(-20));
            setMensagens((atual) => [
                ...atual,
                { id: crypto.randomUUID(), autor: "agente", texto: dados.resposta },
            ]);
        } catch (erro) {
            const avisos = {
                400: "Não foi possível enviar a mensagem. Verifique o texto e tente novamente.",
                401: "Entre na sua conta para continuar a conversa.",
                403: "Sua conta não tem permissão para acessar o chat.",
                429: "Muitas mensagens enviadas. Aguarde um pouco e tente novamente.",
            };

            setMensagens((atual) => [
                ...atual,
                {
                    id: crypto.randomUUID(),
                    autor: "agente",
                    texto: avisos[erro.status] || "Não consegui responder agora. Tente novamente em instantes.",
                },
            ]);
        } finally {
            setEnviando(false);
        }
    }

    return (
        <>
            {aberto && (
                <section className="chatbot" role="dialog" aria-label="Chat de atendimento">
                    <header className="chatbot-topo">
                        <img src={mascote} alt="" className="chatbot-mascote" />
                        <button
                            type="button"
                            className="chatbot-fechar"
                            onClick={() => setAberto(false)}
                            aria-label="Fechar chat"
                        >
                            <i className="fi fi-rr-cross-small"></i>
                        </button>
                    </header>

                    <div className="chatbot-mensagens" aria-live="polite">
                        {mensagens.map((mensagem) => (
                            <div key={mensagem.id} className={`chatbot-mensagem ${mensagem.autor}`}>
                                <span className="chatbot-autor">
                                    {mensagem.autor === "agente" ? nome_agente : "Você"}
                                </span>
                                {mensagem.autor === "agente" ? (
                                    <div className="chatbot-markdown">
                                        <Markdown>{mensagem.texto}</Markdown>
                                    </div>
                                ) : (
                                    <p>{mensagem.texto}</p>
                                )}
                            </div>
                        ))}

                        {enviando && (
                            <div className="chatbot-mensagem agente">
                                <span className="chatbot-autor">{nome_agente}</span>
                                <p className="chatbot-digitando">Digitando...</p>
                            </div>
                        )}

                        <div ref={fimDaLista} />
                    </div>

                    <form className="chatbot-rodape" onSubmit={enviar}>
                        <input
                            type="text"
                            placeholder="Escreva aqui..."
                            value={texto}
                            maxLength={1000}
                            onChange={(e) => setTexto(e.target.value)}
                        />
                        <button
                            type="submit"
                            className="chatbot-enviar"
                            disabled={!texto.trim() || enviando}
                            aria-label="Enviar mensagem"
                        >
                            <i className="fi fi-rr-paper-plane"></i>
                        </button>
                    </form>
                </section>
            )}

            <button
                type="button"
                className="chatbot-abrir"
                onClick={() => setAberto(!aberto)}
                aria-expanded={aberto}
                aria-label={aberto ? "Fechar chat" : "Abrir chat"}
            >
                <img src={mascote} alt="" />
            </button>
        </>
    );
}

export default Chatbot;

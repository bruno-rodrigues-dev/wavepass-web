import { getAuthToken } from "../utils/authToken";

const BASE_URL = (import.meta.env.VITE_API_URL || "http://localhost:8080").replace(/\/+$/, "");

export async function api(caminho, opcoes = {}) {
    const { auth = true, body, headers, ...config } = opcoes;
    const token = auth ? getAuthToken() : null;

    const resposta = await fetch(`${BASE_URL}${caminho}`, {
        ...config,
        headers: {
            ...(body !== undefined && { "Content-Type": "application/json" }),
            ...(token && { Authorization: `Bearer ${token}` }),
            ...headers,
        },
        body: body === undefined ? undefined : JSON.stringify(body),
    });

    if (!resposta.ok) {
        const corpo = await resposta.json().catch(() => null);
        const campos = Array.isArray(corpo?.erros) ? corpo.erros : [];
        const mensagens = campos.map((campo) => campo.mensagem).filter(Boolean).join(", ");
        const erro = new Error(mensagens || corpo?.mensagem || `Erro ${resposta.status}`);
        erro.status = resposta.status;
        erro.campos = campos;
        throw erro;
    }

    return resposta.status === 204 ? null : resposta.json();
}

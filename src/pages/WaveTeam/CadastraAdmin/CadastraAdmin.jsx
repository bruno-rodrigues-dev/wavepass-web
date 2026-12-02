import { useState } from "react";
import Navbar from "../../../components/Navbar/Navbar";
import { itensWavepass } from "../../../data/menus";
import { useFetch } from "../../../hooks/useFetch";
import "./CadastraAdmin.css";

export default function CadastraAdmin() {
    const [nome, setNome] = useState("");
    const [nomeEmpresa, setNomeEmpresa] = useState("");
    const [email, setEmail] = useState("");
    const [cnpj, setCnpj] = useState("");
    const [telefone, setTelefone] = useState("");
    const [senha, setSenha] = useState("");
    const [confirmarSenha, setConfirmarSenha] = useState("");
    const [mensagem, setMensagem] = useState("");

    const requisitosSenha = [
        { texto: "Letra maiúscula", atendido: /[A-Z]/.test(senha) },
        { texto: "Letra minúscula", atendido: /[a-z]/.test(senha) },
        { texto: "Número", atendido: /[0-9]/.test(senha) },
        { texto: "Caractere especial", atendido: /[^A-Za-z0-9]/.test(senha) },
    ];
    const cnpjDigitos = cnpj.replace(/\D/g, "");
    const cnpjApenasNumeros = cnpj.length > 0 && /^\d+$/.test(cnpj);
    const cnpjTem14Digitos = cnpjDigitos.length === 14;

    const { refetch, isLoading } = useFetch({
        endpoint: "/api/wavepass/usuario/registerAdmin",
        method: "POST",
        autoFetch: false,
        auth: true,
    });

    async function handleSubmit(e) {
        e.preventDefault();
        setMensagem("");

        if (senha !== confirmarSenha) {
            setMensagem("As senhas não coincidem.");
            return;
        }

        const novoAdm = {
            nome,
            nomeEmpresa,
            email,
            cnpj: cnpj.replace(/\D/g, ""),
            telefone,
            senha,
        };

        const resultado = await refetch(novoAdm);

        if (resultado.error) {
            setMensagem(
                resultado.error.message || "Erro ao cadastrar administrador."
            );
            return;
        }

        setMensagem(
            resultado.data?.mensagem || "Administrador cadastrado com sucesso!"
        );

        setNome("");
        setNomeEmpresa("");
        setEmail("");
        setCnpj("");
        setTelefone("");
        setSenha("");
        setConfirmarSenha("");
    }

    return (
        <section className="pageContainer">
            <Navbar itens={itensWavepass} />

            <main className="mainContent flex">
                <h1 className="titulo">Cadastrar administrador</h1>

                <form className="formContainer flex" onSubmit={handleSubmit}>
                    <div className="inputContainer">
                        <label htmlFor="nome">Nome do responsável</label>
                        <input
                            id="nome"
                            value={nome}
                            onChange={(e) => setNome(e.target.value)}
                            type="text"
                            placeholder="Digite o nome completo"
                            required
                        />
                    </div>

                    <div className="inputContainer">
                        <label htmlFor="nomeEmpresa">Nome da empresa</label>
                        <input
                            id="nomeEmpresa"
                            value={nomeEmpresa}
                            onChange={(e) => setNomeEmpresa(e.target.value)}
                            type="text"
                            placeholder="Digite o nome da empresa"
                            required
                        />
                    </div>

                    <div className="inputContainer">
                        <label htmlFor="email">E-mail</label>
                        <input
                            id="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            type="email"
                            placeholder="example@email.com"
                            required
                        />
                    </div>

                    <div className="inputContainer">
                        <label htmlFor="cnpj">CNPJ</label>
                        <input
                            id="cnpj"
                            value={cnpj}
                            onChange={(e) => setCnpj(e.target.value)}
                            type="text"
                            placeholder="Digite o CNPJ"
                            maxLength={18}
                            required
                        />
                        <ul className="validacao-lista" aria-label="Validação do CNPJ">
                            <li className={cnpjApenasNumeros ? "validacao-atendida" : "validacao-pendente"}>
                                CNPJ contém apenas números: {cnpjApenasNumeros ? "Atende" : "Pendente"}
                            </li>
                            <li className={cnpjTem14Digitos ? "validacao-atendida" : "validacao-pendente"}>
                                CNPJ possui exatamente 14 dígitos: {cnpjTem14Digitos ? "Atende" : "Pendente"}
                            </li>
                        </ul>
                    </div>

                    <div className="inputContainer">
                        <label htmlFor="telefone">Telefone</label>
                        <input
                            id="telefone"
                            value={telefone}
                            onChange={(e) => setTelefone(e.target.value)}
                            type="tel"
                            placeholder="Digite o telefone"
                        />
                    </div>

                    <div className="inputContainer">
                        <label htmlFor="senha">Senha provisória</label>
                        <input
                            id="senha"
                            value={senha}
                            onChange={(e) => setSenha(e.target.value)}
                            type="password"
                            placeholder="Digite a senha"
                            minLength={6}
                            required
                        />
                        <ul className="validacao-lista" aria-label="Requisitos da senha">
                            {requisitosSenha.map((requisito) => (
                                <li
                                    key={requisito.texto}
                                    className={requisito.atendido ? "validacao-atendida" : "validacao-pendente"}
                                >
                                    {requisito.texto}: {requisito.atendido ? "Atende" : "Pendente"}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="inputContainer">
                        <label htmlFor="confirmarSenha">
                            Confirme a senha provisória
                        </label>
                        <input
                            id="confirmarSenha"
                            value={confirmarSenha}
                            onChange={(e) => setConfirmarSenha(e.target.value)}
                            type="password"
                            placeholder="Confirme a senha"
                            required
                        />
                    </div>

                    {mensagem && <p>{mensagem}</p>}

                    <div className="buttonContainer">
                        <button type="submit" disabled={isLoading}>
                            {isLoading ? "Cadastrando..." : "Cadastrar administrador"}
                        </button>
                    </div>
                </form>
            </main>
        </section>
    );
}

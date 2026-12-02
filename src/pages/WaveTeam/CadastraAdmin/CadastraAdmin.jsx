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

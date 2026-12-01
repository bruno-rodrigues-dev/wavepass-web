import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import "./Login.css";
import { useFetch } from "../../hooks/useFetch";
import { useAuth } from "../../contexts/useAuth";

function Login() {
    const navigate = useNavigate();
    const { state } = useLocation();

    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");
    const [mensagem, setMensagem] = useState("");
    const { login } = useAuth();

    const { refetch, error, isLoading } = useFetch({
        endpoint: "/api/wavepass/usuario/login",
        method: "POST",
        autoFetch: false,
        auth: false,
    });

    async function handleLogin(e) {
        e.preventDefault();

        setMensagem("");

        const { data, error, aborted } = await refetch({ email, senha });
        if (error || aborted) return;

        if (!data?.token) {
            setMensagem("O servidor não retornou o token de login.");
            return;
        }

        login(data, email);
        navigate("/home", { replace: true });
    }

    return (
        <main className="tela-login">

            <form className="painel-login" onSubmit={handleLogin}>
                <h1 className="texto-login">Entre ou cadastre-se</h1>

                {state?.cadastroConcluido && <p role="status">Cadastro realizado com sucesso!</p>}

                <div className="campo-login">
                    <label htmlFor="email">E-mail:</label>
                    <input
                        type="email"
                        id="email"
                        placeholder="Digite seu e-mail"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>

                <div className="campo-login">
                    <label htmlFor="senha">Senha:</label>
                    <input
                        type="password"
                        id="senha"
                        placeholder="Digite a senha"
                        value={senha}
                        onChange={(e) => setSenha(e.target.value)}
                        required
                    />
                </div>

                {(mensagem || error) && <p>{mensagem || error.message}</p>}

                <button type="submit" className="botao-entrar" disabled={isLoading}>
                    {isLoading ? "Entrando..." : "Entrar"}
                </button>

                <p>Não tem conta? <Link to="/Cadastro">Cadastre-se</Link></p>

            </form>

            <section className="painel-imagem" />

        </main>
    )
}

export default Login;

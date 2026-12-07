import { useState, useEffect } from "react";
import "./MembrosAtivos.css";
import Navbar from "../../../components/Navbar/Navbar";
import ModalConfirmacao from "../../../components/ModalConfirmacao/ModalConfirmacao";
import { itensWavepass } from "../../../data/menus";
import { useFetch } from "../../../hooks/useFetch";

export default function MembrosAtivos() {
    const [admins, setAdmins] = useState([]);
    const [paraExcluir, setParaExcluir] = useState(null);
    const [mensagem, setMensagem] = useState("");

    const {
        data,
        error,
        isLoading,
        refetch
    } = useFetch({
        endpoint: "/api/wavepass/usuario",
        method: "GET",
        autoFetch: true,
        auth: true,
    });

    // Atualiza a lista quando os dados chegam da API
    useEffect(() => {
        if (data) {
            const administradores = data.filter(
                (usuario) => usuario.perfil === "ADMIN"
            );

            setAdmins(administradores);
        }
    }, [data]);

    async function confirmarExclusao() {
        if (!paraExcluir) return;

        try {
            const resultado = await fetch(
                `${import.meta.env.VITE_API_URL}/api/wavepass/usuario/${paraExcluir.id}`,
                {
                    method: "DELETE",
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`,
                    },
                }
            );

            if (!resultado.ok) {
                throw new Error("Não foi possível excluir o administrador.");
            }

            setMensagem("Administrador excluído com sucesso!");
            setParaExcluir(null);

            // Atualiza a lista com os dados do backend
            await refetch();

        } catch (error) {
            setMensagem(error.message || "Erro ao excluir administrador.");
        }
    }

    return (
        <>
            <Navbar itens={itensWavepass} />

            <main className={`membros${isLoading ? " area-carregamento" : ""}`}>
                {!isLoading && <h1 className="membros-titulo">Parceiros cadastrados</h1>}

                {mensagem && <p>{mensagem}</p>}

                {isLoading ? (
                    <p className="texto-carregamento">Carregando parceiros...</p>
                ) : error ? (
                    <p>Erro ao carregar parceiros: {error.message}</p>
                ) : admins.length > 0 ? (
                    <div className="membros-lista">
                        {admins.map((admin) => (
                            <article key={admin.id} className="card-admin">
                                <h2>{admin.nomeEmpresa || admin.nome}</h2>
                                <p>Responsável: {admin.nome}</p>
                                <p>E-mail: {admin.email}</p>
                                <p>Tel: {admin.telefone || "Não informado"}</p>

                                <button
                                    type="button"
                                    className="card-admin-excluir"
                                    aria-label={`Excluir ${admin.nome}`}
                                    onClick={() => setParaExcluir(admin)}
                                >
                                    <i className="fi fi-rr-trash"></i>
                                </button>
                            </article>
                        ))}
                    </div>
                ) : (
                    <p className="membros-vazio">
                        Nenhum administrador cadastrado.
                    </p>
                )}
            </main>

            {paraExcluir && (
                <ModalConfirmacao
                    mensagem="Tem certeza de que deseja excluir o administrador?"
                    aoConfirmar={confirmarExclusao}
                    aoCancelar={() => setParaExcluir(null)}
                />
            )}
        </>
    );
}

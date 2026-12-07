import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import "./MeusEventos.css";
import Navbar from "../../../components/Navbar/Navbar";
import CardEvento from "../../../components/CardEvento/CardEvento";
import { itensAdmin } from "../../../data/menus";
import { useFetch } from "../../../hooks/useFetch";
import { mapearEvento } from "../../../utils/mapearEvento";
import { useAuth } from "../../../contexts/useAuth";
import ModalConfirmacao from "../../../components/ModalConfirmacao/ModalConfirmacao";

export default function MeusEventos() {
    const { user } = useAuth();
    const [eventoParaExcluir, setEventoParaExcluir] = useState(null);
    const [eventosExcluidos, setEventosExcluidos] = useState(() => new Set());
    const [erroExclusao, setErroExclusao] = useState("");
    const { data, error, isLoading } = useFetch({
        endpoint: "/api/wavepass/evento/meus-eventos",
        method: "GET",
        autoFetch: true,
        auth: true,
    });

    const eventos = useMemo(
        () => (data?.content ?? [])
            .filter((evento) => !eventosExcluidos.has(String(evento.id)))
            .map(mapearEvento),
        [data, eventosExcluidos]
    );

    const { refetch: excluirEvento, isLoading: excluindo } = useFetch({
        endpoint: `/api/wavepass/evento/${eventoParaExcluir?.id ?? ""}`,
        method: "DELETE",
        autoFetch: false,
        auth: true,
    });

    async function confirmarExclusao() {
        if (!eventoParaExcluir || excluindo) return;

        setErroExclusao("");
        const resultado = await excluirEvento();

        if (resultado.error || resultado.aborted) {
            setErroExclusao("Não foi possível excluir o evento.");
            return;
        }

        setEventosExcluidos((atual) => new Set(atual).add(String(eventoParaExcluir.id)));
        setEventoParaExcluir(null);
    }

    return (
        <>
            <Navbar itens={itensAdmin} />

            <main className={`meus-eventos${isLoading ? " area-carregamento" : ""}`}>
                {!isLoading && <h1 className="meus-eventos-titulo">Meus Eventos</h1>}

                {isLoading ? (
                    <p className="texto-carregamento">Carregando eventos...</p>
                ) : error ? (
                    <p>Erro ao carregar eventos: {error.message}</p>
                ) : eventos.length > 0 ? (
                    <div className="meus-eventos-lista">
                        {eventos.map((evento) => (
                            <article className="meus-eventos-item" key={evento.id}>
                                <CardEvento evento={evento} resumido />
                                <div className="meus-eventos-acoes">
                                    {user?.perfil === "ADMIN" && (
                                        <>
                                            <Link
                                                className="meus-eventos-acao meus-eventos-editar"
                                                to={`/admin/novo-evento?editar=${evento.id}`}
                                                aria-label={`Editar evento ${evento.titulo}`}
                                                title="Editar evento"
                                            >
                                                <i className="fi fi-rr-pencil" aria-hidden="true"></i>
                                            </Link>
                                            <button
                                                className="meus-eventos-acao meus-eventos-excluir"
                                                type="button"
                                                aria-label={`Excluir evento ${evento.titulo}`}
                                                title="Excluir evento"
                                                onClick={() => {
                                                    setErroExclusao("");
                                                    setEventoParaExcluir(evento);
                                                }}
                                            >
                                                <i className="fi fi-rr-trash" aria-hidden="true"></i>
                                            </button>
                                        </>
                                    )}
                                </div>
                            </article>
                        ))}
                    </div>
                ) : (
                    <p className="meus-eventos-vazio">
                        Você ainda não cadastrou eventos.
                    </p>
                )}
            </main>

            {eventoParaExcluir && (
                <ModalConfirmacao
                    mensagem="Tem certeza de que deseja excluir este evento?"
                    textoCancelar="Cancelar"
                    textoConfirmar="Excluir"
                    cancelarPrimeiro
                    erro={erroExclusao}
                    isLoading={excluindo}
                    aoConfirmar={confirmarExclusao}
                    aoCancelar={() => {
                        if (!excluindo) {
                            setErroExclusao("");
                            setEventoParaExcluir(null);
                        }
                    }}
                />
            )}
        </>
    );
}

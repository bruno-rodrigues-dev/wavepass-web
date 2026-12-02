import { useMemo } from "react";
import { Link } from "react-router-dom";
import "./MeusEventos.css";
import Navbar from "../../../components/Navbar/Navbar";
import CardEvento from "../../../components/CardEvento/CardEvento";
import { itensAdmin } from "../../../data/menus";
import { useFetch } from "../../../hooks/useFetch";
import { mapearEvento } from "../../../utils/mapearEvento";
import { useAuth } from "../../../contexts/useAuth";

export default function MeusEventos() {
    const { user } = useAuth();
    const { data, error, isLoading } = useFetch({
        endpoint: "/api/wavepass/evento/meus-eventos",
        method: "GET",
        autoFetch: true,
        auth: true,
    });

    const eventos = useMemo(
        () => (data?.content ?? []).map(mapearEvento),
        [data]
    );

    return (
        <>
            <Navbar itens={itensAdmin} />

            <main className="meus-eventos">
                <h1 className="meus-eventos-titulo">Meus Eventos</h1>

                {isLoading ? (
                    <p>Carregando eventos...</p>
                ) : error ? (
                    <p>Erro ao carregar eventos: {error.message}</p>
                ) : eventos.length > 0 ? (
                    <div className="meus-eventos-lista">
                        {eventos.map((evento) => (
                            <article className="meus-eventos-item" key={evento.id}>
                                <CardEvento evento={evento} resumido />
                                <div className="meus-eventos-acoes">
                                    {user?.perfil === "ADMIN" && (
                                        <Link
                                            className="meus-eventos-botao meus-eventos-editar"
                                            to={`/admin/novo-evento?editar=${evento.id}`}
                                        >
                                            Editar evento
                                        </Link>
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
        </>
    );
}

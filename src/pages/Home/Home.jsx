import { useState, useMemo } from "react";
import "./Home.css";
import Navbar from "../../components/Navbar/Navbar";
import Destaques from "../../components/Destaques/Destaques";
import Categorias from "../../components/Categorias/Categorias";
import Eventos from "../../components/Eventos/Eventos";
import { categorias } from "../../data/categorias";
import { useFetch } from "../../hooks/useFetch";
import { mapearEvento } from "../../utils/mapearEvento";

function Home() {
    const [categoriaSelecionada, setCategoriaSelecionada] = useState(null);

    const { data, error, isLoading } = useFetch({
        endpoint: "/api/wavepass/evento?size=100",
        method: "GET",
        autoFetch: true,
        auth: false,
    });

    const eventos = useMemo(
        () => (data?.content ?? []).map(mapearEvento),
        [data]
    );

    const eventosFiltrados = useMemo(() => {
        if (!categoriaSelecionada) {
            return eventos;
        }

        const valorApi = categorias.find(({ id }) => id === categoriaSelecionada)?.valorApi;

        return eventos.filter(
            (evento) => String(evento.categoria ?? "").toUpperCase() === valorApi
        );
    }, [eventos, categoriaSelecionada]);

    return (
        <>
            <Navbar />

            <main className={`tela-home${isLoading ? " area-carregamento" : ""}`}>
                {isLoading && <p className="texto-carregamento">Carregando eventos...</p>}

                {error && (
                    <p>Erro ao carregar eventos: {error.message}</p>
                )}

                {!isLoading && !error && (
                    <>
                        <Destaques eventos={eventos} />

                        <Categorias
                            selecionada={categoriaSelecionada}
                            onSelecionar={setCategoriaSelecionada}
                        />

                        <Eventos
                            eventos={eventosFiltrados}
                        />
                    </>
                )}
            </main>
        </>
    );
}

export default Home;

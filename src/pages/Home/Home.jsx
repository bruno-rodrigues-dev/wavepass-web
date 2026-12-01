import { useState } from "react";
import "./Home.css";
import Navbar from "../../components/Navbar/Navbar";
import Destaques from "../../components/Destaques/Destaques";
import Categorias from "../../components/Categorias/Categorias";
import Eventos from "../../components/Eventos/Eventos";
import { useFetch } from "../../hooks/useFetch";

function Home() {
    const [categoriaSelecionada, setCategoriaSelecionada] = useState(null);

    const {data, error, isLoading} = useFetch({
        endpoint: "/api/wavepass/evento",
        method: "GET",
        autoFetch: true,
        auth: false,
    });

    return (
        <>
            <Navbar />
            <main className="tela-home">
                <Destaques />
                <Categorias
                    selecionada={categoriaSelecionada}
                    onSelecionar={setCategoriaSelecionada}
                />

                {isLoading && <p>Carregando Eventos</p>}

                {error && (
                    <p>Erro ao carregar eventos: {error.message}</p>
                )}

                {!isLoading && !error && (
                    <Eventos
                        eventos={data}
                        categoriaSelecionada={categoriaSelecionada}
                    />
                )}
            </main>
        </>
    );
}

export default Home;
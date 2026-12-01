import { useState, useEffect } from "react";
import "./NovoEvento.css";
import Navbar from "../../../components/Navbar/Navbar";
import { itensAdmin } from "../../../data/menus";
import { categorias } from "../../../data/categorias";

// lista provisória; combinar com o back (campo "genero")
const assuntos = ["Musical", "Show", "Comédia", "Festival", "Exposição", "Esporte", "Gastronomia"];

const LIMITE_DESCRICAO = 1000;

function formatarSessao(valor) {
    return new Date(valor).toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" });
}

export default function NovoEvento() {
    const [nome, setNome] = useState("");
    const [imagem, setImagem] = useState(null);
    const [previa, setPrevia] = useState("");
    const [assunto, setAssunto] = useState("");
    const [categoria, setCategoria] = useState("");
    const [descricao, setDescricao] = useState("");
    const [datas, setDatas] = useState([]);
    const [novaData, setNovaData] = useState("");
    const [erroData, setErroData] = useState("");

    useEffect(() => {
        if (!imagem) {
            setPrevia("");
            return;
        }
        const url = URL.createObjectURL(imagem);
        setPrevia(url);
        return () => URL.revokeObjectURL(url);
    }, [imagem]);

    function adicionarData() {
        if (!novaData) return;

        if (new Date(novaData) < new Date()) {
            setErroData("A data do evento deve ser no presente ou futuro.");
            return;
        }

        if (datas.includes(novaData)) {
            setErroData("Essa data já foi adicionada.");
            return;
        }

        setDatas([...datas, novaData].sort());
        setNovaData("");
        setErroData("");
    }

    function removerData(data) {
        setDatas(datas.filter((item) => item !== data));
    }

    function handleSubmit(e) {
        e.preventDefault();

        if (datas.length === 0) {
            setErroData("Adicione pelo menos uma data para o evento.");
            return;
        }

        const novoEvento = {
            nome,
            imagem,
            genero: assunto,
            categoria,
            descricaoCompleta: descricao,
            datas,
        };
        console.log(novoEvento);
        // TODO: enviar para a API quando as demais informações existirem
    }

    return (
        <>
            <Navbar itens={itensAdmin} />

            <main className="novo-evento">
                <form onSubmit={handleSubmit}>
                    <div className="novo-evento-topo">
                        <h1 className="novo-evento-titulo">Cadastro de Eventos</h1>
                        <button type="submit" className="novo-evento-botao">Cadastrar evento</button>
                    </div>

                    <section className="secao">
                        <h2 className="secao-titulo">1. Informações básicas</h2>
                        <p className="secao-descricao">Adicione as principais informações do evento.</p>

                        <div className="campo">
                            <label htmlFor="nome">Nome do evento</label>
                            <input
                                id="nome"
                                type="text"
                                placeholder="Nome do evento"
                                value={nome}
                                onChange={(e) => setNome(e.target.value)}
                                required
                            />
                        </div>

                        <div className="campo">
                            <span className="campo-rotulo">Imagem de divulgação</span>
                            <label className="envio-imagem" htmlFor="imagem">
                                {previa ? (
                                    <img src={previa} alt="Prévia da imagem" />
                                ) : (
                                    <i className="fi fi-rr-picture"></i>
                                )}
                            </label>
                            <input
                                id="imagem"
                                type="file"
                                accept="image/*"
                                hidden
                                onChange={(e) => setImagem(e.target.files[0] ?? null)}
                            />
                        </div>

                        <p className="campo-rotulo">Classifique o seu evento</p>
                        <div className="campos-duplos">
                            <div className="campo">
                                <label htmlFor="assunto">Assunto</label>
                                <select
                                    id="assunto"
                                    value={assunto}
                                    onChange={(e) => setAssunto(e.target.value)}
                                    required
                                >
                                    <option value="" disabled>Selecione uma opção</option>
                                    {assuntos.map((item) => (
                                        <option key={item} value={item}>{item}</option>
                                    ))}
                                </select>
                            </div>

                            <div className="campo">
                                <label htmlFor="categoria">Categoria</label>
                                <select
                                    id="categoria"
                                    value={categoria}
                                    onChange={(e) => setCategoria(e.target.value)}
                                    required
                                >
                                    <option value="" disabled>Selecione uma opção</option>
                                    {categorias.map((item) => (
                                        <option key={item.id} value={item.nome}>{item.nome}</option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <div className="campo">
                            <label htmlFor="descricao">Descrição do evento</label>
                            <textarea
                                id="descricao"
                                placeholder="Conte os detalhes do evento"
                                maxLength={LIMITE_DESCRICAO}
                                value={descricao}
                                onChange={(e) => setDescricao(e.target.value)}
                                required
                            />
                            <span className="contador">
                                {descricao.length}/{LIMITE_DESCRICAO}
                            </span>
                        </div>

                        <div className="campo">
                            <label htmlFor="nova-data">Datas do evento</label>

                            <div className="datas-nova">
                                <input
                                    id="nova-data"
                                    type="datetime-local"
                                    value={novaData}
                                    onChange={(e) => setNovaData(e.target.value)}
                                    onKeyDown={(e) => {
                                        if (e.key === "Enter") {
                                            e.preventDefault();
                                            adicionarData();
                                        }
                                    }}
                                />
                                <button type="button" className="datas-adicionar" onClick={adicionarData}>
                                    Adicionar
                                </button>
                            </div>

                            {erroData && <p className="campo-erro">{erroData}</p>}

                            {datas.length > 0 && (
                                <ul className="datas-lista">
                                    {datas.map((data) => (
                                        <li key={data} className="datas-item">
                                            {formatarSessao(data)}
                                            <button
                                                type="button"
                                                className="datas-remover"
                                                aria-label={`Remover ${formatarSessao(data)}`}
                                                onClick={() => removerData(data)}
                                            >
                                                <i className="fi fi-rr-cross-small"></i>
                                            </button>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    </section>
                </form>
            </main>
        </>
    );
}
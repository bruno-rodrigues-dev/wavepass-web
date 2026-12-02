
import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import "./NovoEvento.css";
import Navbar from "../../../components/Navbar/Navbar";
import { itensAdmin } from "../../../data/menus";
import { useFetch } from "../../../hooks/useFetch";
import { useAuth } from "../../../contexts/useAuth";

const assuntos = [
    "Musical",
    "Show",
    "Comédia",
    "Festival",
    "Exposição",
    "Gastronomia",
];

const categorias = [
    { valor: "SHOW", nome: "Shows" },
    { valor: "TEATRO", nome: "Teatro" },
    { valor: "FESTA", nome: "Festas" },
    { valor: "ESPORTES", nome: "Esportes" },
    { valor: "EXPOSICAO", nome: "Exposições" },
    { valor: "FILMES", nome: "Filmes / Cinema" },
    { valor: "GASTRONOMIA", nome: "Gastronomia" },
    { valor: "GAMES", nome: "Games" },
    { valor: "OUTROS", nome: "Outros" },
];

const tiposSetor = [
    { valor: "PISTA", nome: "Pista" },
    { valor: "VIP", nome: "VIP" },
    { valor: "CAMAROTE", nome: "Camarote" },
    { valor: "ARQUIBANCADA", nome: "Arquibancada" },
    { valor: "FRISA", nome: "Frisa" },
    { valor: "INGRESSO_GERAL", nome: "Ingresso geral" },
];

const estados = [
    "AC", "AL", "AP", "AM", "BA", "CE", "DF", "ES",
    "GO", "MA", "MT", "MS", "MG", "PA", "PB", "PR",
    "PE", "PI", "RJ", "RN", "RS", "RO", "RR", "SC",
    "SE", "SP", "TO",
];

const LIMITE_DESCRICAO = 1000;

function formatarSessao(valor) {
    return new Date(valor).toLocaleString("pt-BR", {
        dateStyle: "short",
        timeStyle: "short",
    });
}

export default function NovoEvento() {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const { user } = useAuth();
    const editarId = searchParams.get("editar");
    const semPermissaoEdicao = Boolean(editarId) && user?.perfil !== "ADMIN";
    const [nome, setNome] = useState("");
    const [artistas, setArtistas] = useState("");
    const [assunto, setAssunto] = useState("");
    const [categoria, setCategoria] = useState("");
    const [faixaEtaria, setFaixaEtaria] = useState(0);

    const [imagemCard, setImagemCard] = useState("");
    const [imagemBanner, setImagemBanner] = useState("");

    const [local, setLocal] = useState("");
    const [cidade, setCidade] = useState("");
    const [estado, setEstado] = useState("");

    const [descricaoCurta, setDescricaoCurta] = useState("");
    const [descricaoCompleta, setDescricaoCompleta] = useState("");

    const [precoMinimo, setPrecoMinimo] = useState("");
    const [corTema, setCorTema] = useState("#253b70");

    const [datas, setDatas] = useState([]);
    const [novaData, setNovaData] = useState("");
    const [erroData, setErroData] = useState("");

    const [setores, setSetores] = useState([
        { id: 1, tipo: "", preco: "" },
    ]);

    const [mensagem, setMensagem] = useState("");
    const [tipoMensagem, setTipoMensagem] = useState("");
    const [carregandoEvento, setCarregandoEvento] = useState(Boolean(editarId) && !semPermissaoEdicao);
    const [erroEvento, setErroEvento] = useState(null);
    const { refetch: buscarEvento } = useFetch({
        endpoint: `/api/wavepass/evento/${editarId ?? ""}`,
        method: "GET",
        autoFetch: false,
        auth: true,
    });

    const { refetch, isLoading: salvando } = useFetch({
        endpoint: editarId
            ? `/api/wavepass/evento/${editarId}`
            : "/api/wavepass/evento",
        method: editarId ? "PUT" : "POST",
        autoFetch: false,
        auth: true,
    });

    useEffect(() => {
        if (!editarId || semPermissaoEdicao) return;
        let ativo = true;

        buscarEvento().then(({ data, error, aborted }) => {
            if (!ativo || aborted) return;
            if (error || !data) {
                setErroEvento(error || new Error("A API não retornou os dados do evento."));
                setCarregandoEvento(false);
                return;
            }

            setNome(data.nome ?? "");
            setArtistas(data.artistas ?? "");
            setAssunto(data.genero ?? "");
            setCategoria(data.categoria ?? "");
            setFaixaEtaria(data.faixaEtaria ?? 0);
            setImagemCard(data.imagemCard ?? "");
            setImagemBanner(data.imagemBanner ?? "");
            setLocal(data.local ?? "");
            setCidade(data.cidade ?? "");
            setEstado(data.estado ?? "");
            setDescricaoCurta(data.descricaoCurta ?? "");
            setDescricaoCompleta(data.descricaoCompleta ?? "");
            setPrecoMinimo(String(data.precoMinimo ?? ""));
            setCorTema(data.corTema ?? "#253b70");
            setDatas((data.sessoes ?? []).map((sessao) => sessao.dataHora.slice(0, 16)).sort());
            setSetores((data.setores ?? []).map((setor, index) => ({
                id: setor.id ?? index + 1,
                tipo: setor.tipo,
                preco: String(setor.preco),
            })));
            setCarregandoEvento(false);
        });

        return () => { ativo = false; };
    }, [buscarEvento, editarId, semPermissaoEdicao]);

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

        setDatas((atual) => [...atual, novaData].sort());
        setNovaData("");
        setErroData("");
    }

    function removerData(data) {
        setDatas((atual) => atual.filter((item) => item !== data));
    }

    function adicionarSetor() {
        setSetores((atual) => [
            ...atual,
            {
                id: Date.now(),
                tipo: "",
                preco: "",
            },
        ]);
    }

    function atualizarSetor(id, campo, valor) {
        setSetores((atual) =>
            atual.map((setor) =>
                setor.id === id
                    ? { ...setor, [campo]: valor }
                    : setor
            )
        );
    }

    function removerSetor(id) {
        setSetores((atual) => atual.filter((setor) => setor.id !== id));
    }

    async function handleSubmit(e) {
        e.preventDefault();

        setMensagem("");
        setTipoMensagem("");

        if (datas.length === 0) {
            setErroData("Adicione pelo menos uma data para o evento.");
            return;
        }

        setErroData("");

        if (setores.length === 0) {
            setMensagem("Adicione pelo menos um setor ao evento.");
            setTipoMensagem("erro");
            return;
        }

        const setorInvalido = setores.some(
            (setor) =>
                !setor.tipo ||
                !setor.preco ||
                Number(setor.preco) <= 0
        );

        if (setorInvalido) {
            setMensagem("Preencha o tipo e o preço de todos os setores.");
            setTipoMensagem("erro");
            return;
        }

        const evento = {
            nome,
            artistas,
            genero: assunto,
            categoria,
            faixaEtaria: Number(faixaEtaria),
            datas: datas.map((data) => `${data}:00`),
            local,
            cidade,
            estado,
            precoMinimo: Number(precoMinimo),
            corTema,
            imagemBanner,
            imagemCard,
            descricaoCurta,
            descricaoCompleta,
            setores: setores.map((setor) => ({
                tipo: setor.tipo,
                preco: Number(setor.preco),
            })),
        };

        const { data, error, aborted } = await refetch(evento);

        if (aborted) return;

        if (error) {
            setMensagem(error.message || "Não foi possível cadastrar o evento.");
            setTipoMensagem("erro");
            return;
        }

        setMensagem(data?.mensagem || "Evento cadastrado com sucesso!");
        setTipoMensagem("sucesso");
        if (editarId) {
            navigate("/admin/meus-eventos", { replace: true });
        }
    }

    return (
        <>
            <Navbar itens={itensAdmin} />

            <main className="novo-evento">
                <form onSubmit={handleSubmit}>

                    <div className="novo-evento-topo">
                        <h1 className="novo-evento-titulo">
                            {editarId ? "Editar evento" : "Cadastro de Eventos"}
                        </h1>
                    </div>

                    {(semPermissaoEdicao || carregandoEvento || erroEvento) && (
                        <p className={semPermissaoEdicao || erroEvento ? "mensagem-erro" : "secao-descricao"}>
                            {semPermissaoEdicao
                                ? "Somente administradores podem editar eventos."
                                : erroEvento?.message || "Carregando dados do evento..."}
                        </p>
                    )}

                    {mensagem && (
                        <p className={
                            tipoMensagem === "sucesso"
                                ? "mensagem-sucesso"
                                : "mensagem-erro"
                        }>
                            {mensagem}
                        </p>
                    )}

                    <section className="secao" aria-busy={carregandoEvento}>
                        <h2 className="secao-titulo">
                            1. Informações básicas
                        </h2>

                        <p className="secao-descricao">
                            Adicione as principais informações do evento.
                        </p>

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

                        <div className="campos-duplos">
                            <div className="campo">
                                <label htmlFor="assunto">Assunto</label>
                                <select
                                    id="assunto"
                                    value={assunto}
                                    onChange={(e) => setAssunto(e.target.value)}
                                    required
                                >
                                    <option value="" disabled>
                                        Selecione uma opção
                                    </option>

                                    {assuntos.map((item) => (
                                        <option key={item} value={item}>
                                            {item}
                                        </option>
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
                                    <option value="" disabled>
                                        Selecione uma opção
                                    </option>

                                    {categorias.map((item) => (
                                        <option key={item.valor} value={item.valor}>
                                            {item.nome}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <div className="campo">
                            <label htmlFor="faixaEtaria">
                                Classificação indicativa (idade mínima)
                            </label>

                            <input
                                id="faixaEtaria"
                                type="number"
                                min="0"
                                value={faixaEtaria}
                                onChange={(e) => setFaixaEtaria(e.target.value)}
                                required
                            />
                        </div>

                        <div className="campo">
                            <label htmlFor="artistas">Artistas (opcional)</label>
                            <input
                                id="artistas"
                                type="text"
                                value={artistas}
                                onChange={(e) => setArtistas(e.target.value)}
                            />
                        </div>

                        <div className="campo">
                            <label htmlFor="descricaoCurta">
                                Descrição curta
                            </label>

                            <textarea
                                id="descricaoCurta"
                                placeholder="Resumo do evento"
                                value={descricaoCurta}
                                onChange={(e) => setDescricaoCurta(e.target.value)}
                                required
                            />
                        </div>

                        <div className="campo">
                            <label htmlFor="descricaoCompleta">
                                Descrição completa
                            </label>

                            <textarea
                                id="descricaoCompleta"
                                placeholder="Conte todos os detalhes do evento"
                                maxLength={LIMITE_DESCRICAO}
                                value={descricaoCompleta}
                                onChange={(e) => setDescricaoCompleta(e.target.value)}
                                required
                            />

                            <span className="contador">
                                {descricaoCompleta.length}/{LIMITE_DESCRICAO}
                            </span>
                        </div>
                    </section>

                    {/* IMAGENS E LOCALIZAÇÃO */}

                    <section className="secao">
                        <h2 className="secao-titulo">
                            2. Imagens e localização
                        </h2>

                        <p className="secao-descricao">
                            Informe os links das imagens e o endereço do evento.
                        </p>

                        <div className="campo">
                            <label htmlFor="imagemCard">
                                Link da imagem do card
                            </label>

                            <input
                                id="imagemCard"
                                type="url"
                                placeholder="https://..."
                                value={imagemCard}
                                onChange={(e) => setImagemCard(e.target.value)}
                                required
                            />

                            {imagemCard && (
                                <div className="previa-imagem">
                                    <img
                                        src={imagemCard}
                                        alt="Prévia da imagem do card"
                                    />
                                </div>
                            )}
                        </div>

                        <div className="campo">
                            <label htmlFor="imagemBanner">
                                Link da imagem do banner
                            </label>

                            <input
                                id="imagemBanner"
                                type="url"
                                placeholder="https://..."
                                value={imagemBanner}
                                onChange={(e) => setImagemBanner(e.target.value)}
                                required
                            />

                            {imagemBanner && (
                                <div className="previa-imagem">
                                    <img
                                        src={imagemBanner}
                                        alt="Prévia da imagem do banner"
                                    />
                                </div>
                            )}
                        </div>

                        <div className="campo">
                            <label htmlFor="local">Local do evento</label>
                            <input
                                id="local"
                                type="text"
                                placeholder="Nome do espaço ou estabelecimento"
                                value={local}
                                onChange={(e) => setLocal(e.target.value)}
                                required
                            />
                        </div>

                        <div className="campos-duplos">
                            <div className="campo">
                                <label htmlFor="cidade">Cidade</label>
                                <input
                                    id="cidade"
                                    type="text"
                                    placeholder="Cidade"
                                    value={cidade}
                                    onChange={(e) => setCidade(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="campo">
                                <label htmlFor="estado">Estado</label>
                                <select
                                    id="estado"
                                    value={estado}
                                    onChange={(e) => setEstado(e.target.value)}
                                    required
                                >
                                    <option value="" disabled>
                                        Selecione o estado
                                    </option>

                                    {estados.map((uf) => (
                                        <option key={uf} value={uf}>
                                            {uf}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>
                    </section>

                    {/* DATAS, VALORES E SETORES */}

                    <section className="secao">
                        <h2 className="secao-titulo">
                            3. Datas, valores e setores
                        </h2>

                        <p className="secao-descricao">
                            Defina as datas, os preços e os setores disponíveis.
                        </p>

                        <div className="campo">
                            <label htmlFor="nova-data">
                                Datas e horários do evento
                            </label>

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

                                <button
                                    type="button"
                                    className="datas-adicionar"
                                    onClick={adicionarData}
                                >
                                    Adicionar
                                </button>
                            </div>

                            {erroData && (
                                <p className="campo-erro">{erroData}</p>
                            )}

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

                        <div className="campos-duplos">
                            <div className="campo">
                                <label htmlFor="precoMinimo">
                                    Preço mínimo do evento (R$)
                                </label>

                                <input
                                    id="precoMinimo"
                                    type="number"
                                    min="0"
                                    step="0.01"
                                    placeholder="0,00"
                                    value={precoMinimo}
                                    onChange={(e) => setPrecoMinimo(e.target.value)}
                                    required
                                />
                            </div>

                        </div>

                        <div className="campo">
                            <label>Setores do evento</label>

                            <div className="lista-setores">
                                {setores.map((setor, index) => (
                                    <div className="setor-item" key={setor.id}>
                                        <h3 className="setor-titulo">
                                            Setor {index + 1}
                                        </h3>

                                        <div className="setor-campos">
                                            <div className="campo">
                                                <label htmlFor={`tipo-${setor.id}`}>
                                                    Tipo do setor
                                                </label>

                                                <select
                                                    id={`tipo-${setor.id}`}
                                                    value={setor.tipo}
                                                    onChange={(e) =>
                                                        atualizarSetor(
                                                            setor.id,
                                                            "tipo",
                                                            e.target.value
                                                        )
                                                    }
                                                    required
                                                >
                                                    <option value="" disabled>
                                                        Selecione o setor
                                                    </option>

                                                    {tiposSetor.map((tipo) => (
                                                        <option
                                                            key={tipo.valor}
                                                            value={tipo.valor}
                                                        >
                                                            {tipo.nome}
                                                        </option>
                                                    ))}
                                                </select>
                                            </div>

                                            <div className="campo">
                                                <label htmlFor={`preco-${setor.id}`}>
                                                    Preço (R$)
                                                </label>

                                                <input
                                                    id={`preco-${setor.id}`}
                                                    type="number"
                                                    min="0.01"
                                                    step="0.01"
                                                    placeholder="Ex.: 50,00"
                                                    value={setor.preco}
                                                    onChange={(e) =>
                                                        atualizarSetor(
                                                            setor.id,
                                                            "preco",
                                                            e.target.value
                                                        )
                                                    }
                                                    required
                                                />
                                            </div>
                                        </div>

                                        {setores.length > 1 && (
                                            <button
                                                type="button"
                                                className="setor-remover"
                                                onClick={() => removerSetor(setor.id)}
                                            >
                                                Remover setor
                                            </button>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>

                        <button
                            type="button"
                            className="setor-adicionar"
                            onClick={adicionarSetor}
                        >
                            + Adicionar setor
                        </button>
                    </section>

                    <div className="novo-evento-final">
                        <button
                            type="submit"
                            className="novo-evento-botao"
                            disabled={salvando || carregandoEvento || Boolean(erroEvento) || semPermissaoEdicao}
                        >
                            {salvando
                                ? (editarId ? "Salvando..." : "Cadastrando...")
                                : (editarId ? "Salvar alterações" : "Cadastrar evento")}
                        </button>
                    </div>

                </form>
            </main>
        </>
    );
}

import { useEffect } from "react";
import "./ModalConfirmacao.css";

function ModalConfirmacao({
    mensagem,
    aoConfirmar,
    aoCancelar,
    textoConfirmar = "Sim",
    textoCancelar = "Não",
    cancelarPrimeiro = false,
    erro = "",
    isLoading = false,
}) {
    useEffect(() => {
        function apertarEsc(evento) {
            if (evento.key === "Escape") aoCancelar();
        }
        document.addEventListener("keydown", apertarEsc);
        return () => document.removeEventListener("keydown", apertarEsc);
    }, [aoCancelar]);

    return (
        <div className="modal-fundo" onClick={aoCancelar}>
            <div
                className="modal-caixa"
                role="dialog"
                aria-modal="true"
                aria-label={mensagem}
                onClick={(evento) => evento.stopPropagation()}
            >
                <p className="modal-mensagem">{mensagem}</p>
                {erro && <p className="modal-erro" role="alert">{erro}</p>}

                <div className="modal-botoes">
                    {cancelarPrimeiro ? (
                        <>
                            <button type="button" onClick={aoCancelar} disabled={isLoading} autoFocus>
                                {textoCancelar}
                            </button>
                            <button type="button" onClick={aoConfirmar} disabled={isLoading}>
                                {isLoading ? "Excluindo..." : textoConfirmar}
                            </button>
                        </>
                    ) : (
                        <>
                            <button type="button" onClick={aoConfirmar} disabled={isLoading}>
                                {isLoading ? "Excluindo..." : textoConfirmar}
                            </button>
                            <button type="button" onClick={aoCancelar} disabled={isLoading} autoFocus>
                                {textoCancelar}
                            </button>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}

export default ModalConfirmacao;

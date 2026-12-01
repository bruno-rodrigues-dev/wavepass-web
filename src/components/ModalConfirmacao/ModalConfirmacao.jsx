import { useEffect } from "react";
import "./ModalConfirmacao.css";

function ModalConfirmacao({ mensagem, aoConfirmar, aoCancelar }) {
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

                <div className="modal-botoes">
                    <button type="button" onClick={aoConfirmar}>Sim</button>
                    <button type="button" onClick={aoCancelar} autoFocus>Não</button>
                </div>
            </div>
        </div>
    );
}

export default ModalConfirmacao;
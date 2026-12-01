import { useState } from "react";
import "./MembrosAtivos.css";
import Navbar from "../../../components/Navbar/Navbar";
import ModalConfirmacao from "../../../components/ModalConfirmacao/ModalConfirmacao";
import { itensWavepass } from "../../../data/menus";

// fixo por enquanto; depois virá da API
const adminsIniciais = [
    { id: 1, nome: "Administrador n1", email: "administrador.numero1@email.com", telefone: "(11) 9 1234 - 5678", eventos: 20 },
    { id: 2, nome: "Administrador n2", email: "administrador.numero2@email.com", telefone: "(11) 9 1234 - 5678", eventos: 12 },
    { id: 3, nome: "Administrador n3", email: "administrador.numero3@email.com", telefone: "(11) 9 1234 - 5678", eventos: 8 },
    { id: 4, nome: "Administrador n4", email: "administrador.numero4@email.com", telefone: "(11) 9 1234 - 5678", eventos: 3 },
];

export default function MembrosAtivos() {
    const [admins, setAdmins] = useState(adminsIniciais);
    const [paraExcluir, setParaExcluir] = useState(null);

    function confirmarExclusao() {
        // TODO: chamar DELETE na API quando a rota estiver liberada
        setAdmins((atual) => atual.filter((admin) => admin.id !== paraExcluir.id));
        setParaExcluir(null);
    }

    return (
        <>
            <Navbar itens={itensWavepass} />

            <main className="membros">
                <h1 className="membros-titulo">Parceiros cadastrados</h1>

                {admins.length > 0 ? (
                    <div className="membros-lista">
                        {admins.map((admin) => (
                            <article key={admin.id} className="card-admin">
                                <h2>{admin.nome}</h2>
                                <p>E-mail: {admin.email}</p>
                                <p>Tel: {admin.telefone}</p>
                                <p>Eventos cadastrados: {admin.eventos}</p>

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
                    <p className="membros-vazio">Nenhum administrador cadastrado.</p>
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

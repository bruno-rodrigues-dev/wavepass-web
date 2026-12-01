import "./MeusEventos.css";
import Navbar from "../../../components/Navbar/Navbar";
import CardEvento from "../../../components/CardEvento/CardEvento";
import { itensAdmin } from "../../../data/menus";
import { eventos } from "../../../data/eventos";

export default function MeusEventos() {
    return (
        <>
            <Navbar itens={itensAdmin} />

            <main className="meus-eventos">
                <h1 className="meus-eventos-titulo">Meus Eventos</h1>

                {eventos.length > 0 ? (
                    <div className="meus-eventos-lista">
                        {eventos.map((evento) => (
                            <CardEvento key={evento.id} evento={evento} resumido />
                        ))}
                    </div>
                ) : (
                    <p className="meus-eventos-vazio">Você ainda não cadastrou eventos.</p>
                )}
            </main>
        </>
    );
}
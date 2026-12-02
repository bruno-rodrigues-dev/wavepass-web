import { Navigate, Outlet, Route, Routes } from 'react-router-dom'
import Login from '../pages/Login/Login'
import Cadastro from '../pages/Cadastro/Cadastro'
import ErrorBoundary from '../components/ErrorBoundary'
import Erro from "../pages/Erro/Erro"
import NotFound from "../pages/NotFound/NotFound"
import Home from "../pages/Home/Home"
import Evento from "../pages/Evento/Evento";
import CadastraAdmin from "../pages/WaveTeam/CadastraAdmin/CadastraAdmin";
import MembrosAtivos from "../pages/WaveTeam/MembrosAtivos/MembrosAtivos";
import MeusEventos from "../pages/Admin/MeusEventos/MeusEventos";
import NovoEvento from "../pages/Admin/NovoEvento/NovoEvento";

function AppRoutes() {
    return (
        <ErrorBoundary>
            <Routes>
                <Route path="/" element={<Navigate to="/login" replace />} />
                <Route path="/login" element={<Login />} />
                <Route path="/cadastro" element={<Cadastro />} />
                <Route path="/home" element={<Home />} />
                <Route path="/evento/:id" element={<Evento />} />
                <Route path="/erro" element={<Erro />} />

                {/* Rotas waveteam */}
                <Route path="/waveteam/membros" element={<MembrosAtivos />} />
                <Route path="/waveteam/cadastroDeParceiros" element={<CadastraAdmin />} />

                {/* Rotas admin/promotor */}
                <Route path="/admin/meus-eventos" element={<MeusEventos />} />
                <Route path="/admin/novo-evento" element={<NovoEvento />} />

                <Route path="*" element={<NotFound />} />
            </Routes>
        </ErrorBoundary>
    )
}

export default AppRoutes
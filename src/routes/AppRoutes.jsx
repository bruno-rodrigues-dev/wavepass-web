import { Navigate, Outlet, Route, Routes } from 'react-router-dom'
import Login from '../pages/Login/Login'
import Cadastro from '../pages/Cadastro/Cadastro'
import ErrorBoundary from '../components/ErrorBoundary'
import Erro from "../pages/Erro/Erro"
import NotFound from "../pages/NotFound/NotFound"
import Home from "../pages/Home/Home"
import Evento from "../pages/Evento/Evento"
import CadastraAdmin from '../pages/Admin/CadastraAdmin/CadastraAdmin'
import { getAuthToken } from '../utils/authToken'
import { AuthProvider } from '../contexts/AuthProvider'

function RotasDeVisitante() {
    return getAuthToken() ? <Navigate to="/home" replace /> : <Outlet />
}

function AppRoutes() {
    return (
        <ErrorBoundary>
            <AuthProvider>
                <Routes>
                    <Route element={<RotasDeVisitante />}>
                        <Route path="/login" element={<Login />} />
                        <Route path="/cadastro" element={<Cadastro />} />
                    </Route>
                    <Route path="/home" element={<Home />} />
                    <Route path="/erro" element={<Erro />} />
                    <Route path="*" element={<NotFound />} />
                    <Route path="/evento/:id" element={<Evento />} />

                    {/* Rotas dos adms */}
                    <Route path="/waveteam/cadastroDeParceiros" element={<CadastraAdmin />} />
                </Routes>
            </AuthProvider>
        </ErrorBoundary>
    )
}

export default AppRoutes




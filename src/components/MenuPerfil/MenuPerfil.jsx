import { useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/useAuth";
import "./MenuPerfil.css";

function MenuPerfil({ usuario }) {
    const navigate = useNavigate();
    const { logout } = useAuth();

    function sair() {
        logout();
        navigate("/login", { replace: true });
    }

    return (
        <div className="menu-perfil">
            <div className="menu-perfil-usuario">
                <i className="fi fi-rr-circle-user menu-perfil-avatar"></i>
                <div>
                    <p className="menu-perfil-nome">{usuario.nome || "Minha conta"}</p>
                    <p className="menu-perfil-email">{usuario.email}</p>
                </div>
            </div>

            <button type="button" className="menu-perfil-sair" onClick={sair}>
                Sair
                <i className="fi fi-rr-sign-out-alt"></i>
            </button>
        </div>
    );
}

export default MenuPerfil;

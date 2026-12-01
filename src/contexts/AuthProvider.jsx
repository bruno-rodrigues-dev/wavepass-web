import { useState } from "react";
import { AuthContext } from "./useAuth";
import { clearAuthSession, getAuthUser, saveAuthSession } from "../utils/authToken";

export function AuthProvider({ children }) {
    const [user, setUser] = useState(getAuthUser);

    function login({ token, id, nome, perfil }, email) {
        const user = { id, nome, perfil, email };
        saveAuthSession(token, user);
        setUser(user);
    }

    function logout() {
        clearAuthSession();
        setUser(null);
    }

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

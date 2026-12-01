const TOKEN_KEY = "token";
const USER_KEY = "wavepass.user";

function decodeToken(token) {
    const payload = token?.split(".")[1];
    if (!payload) return null;

    try {
        const base64 = payload.replace(/-/g, "+").replace(/_/g, "/");
        const bytes = Uint8Array.from(atob(base64), (char) => char.charCodeAt(0));
        return JSON.parse(new TextDecoder().decode(bytes));
    } catch {
        return null;
    }
}

export function getAuthToken() {
    const token = localStorage.getItem(TOKEN_KEY);
    const payload = decodeToken(token);

    return Number.isFinite(payload?.exp) && payload.exp * 1000 > Date.now() ? token : null;
}

export function getAuthUser() {
    const payload = decodeToken(getAuthToken());
    if (!payload) return null;

    let user;
    try {
        user = JSON.parse(localStorage.getItem(USER_KEY));
    } catch {
        user = null;
    }

    if (user && user.id === payload.id) return user;

    return { id: payload.id, email: payload.sub, perfil: payload.perfil };
}

export function saveAuthSession(token, user) {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
    localStorage.setItem(TOKEN_KEY, token);
}

export function clearAuthSession() {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
}

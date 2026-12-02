import ErrorBoundary from "./components/ErrorBoundary";
import AppRoutes from "./routes/AppRoutes";
import Chatbot from "./components/Chatbot/Chatbot";
import { useLocation } from "react-router-dom";

function App() {
    const { pathname } = useLocation();
    const ocultarChatbot = pathname === "/login" || pathname === "/cadastro";

    return (
        <ErrorBoundary>
            <AppRoutes />
            {!ocultarChatbot && <Chatbot />}
        </ErrorBoundary>  
    );
}

export default App;

import { useContext } from "react";
import { loginApi, registerApi } from "../services/auth/api.api";



const useAuth = () => {
    const usecontext = useContext(AuthContext);
    const { user, loading } = usecontext;


    const handleRegister = async (username, password) => {
        setloading(true);
        try {
            const response = await registerApi(username, password);
            setUser(response.data);
        } catch (error) {
            console.error("Error registering user:", error);
        }
    };

    const handleLogin = async (username, password) => {
        setloading(true);
        try {
            const response = await loginApi(username, password);
            setUser(response.data);
        } catch (error) {
            console.error("Error logging in user:", error);
        }
    };

    const handleLogout = async () => {
        setloading(true)
        const response = await logoutApi();
        setUser(null);
        setloading(false);
    }

        return { user, loading, handleRegister, handleLogin, handleLogout };
    };


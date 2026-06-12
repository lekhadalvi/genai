import { useContext } from "react";
import { loginApi, registerApi, logoutApi } from "../services/auth.api";
import { AuthContext } from "../context/auth.context";

const useAuth = () => {
    const { user, loading, setUser, setLoading } = useContext(AuthContext);

    const handleRegister = async (credentials) => {
        setLoading(true);
        try {
            const response = await registerApi(credentials);
            setUser(response);
            return response;
        } catch (error) {
            console.error("Error registering user:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleLogin = async (credentials) => {
        setLoading(true);
        try {
            const response = await loginApi(credentials);
            setUser(response);
            return response;
        } catch (error) {
            console.error("Error logging in user:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = async () => {
        setLoading(true);
        try {
            await logoutApi();
            setUser(null);
        } catch (error) {
            console.error("Error logging out user:", error);
        } finally {
            setLoading(false);
        }
    };

    return { user, loading, handleRegister, handleLogin, handleLogout };
};

export default useAuth;

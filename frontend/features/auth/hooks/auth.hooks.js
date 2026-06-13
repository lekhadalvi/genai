import { useContext } from "react";
import { loginApi, registerApi, logoutApi, getmeApi } from "../services/auth.api";
import { AuthContext } from "../context/auth.context";

const useAuth = () => {
    const { user, loading, setUser, setLoading } = useContext(AuthContext);

    const handleRegister = async (credentials) => {
        setLoading(true);
        try {
            const response = await registerApi(credentials);
            // Login response only carries a token; hydrate the real profile
            // so `user` has a consistent shape (name/email) everywhere.
            const profile = await getmeApi();
            setUser(profile);
            return profile;
        } finally {
            setLoading(false);
        }
    };

    const handleLogin = async (credentials) => {
        setLoading(true);
        try {
            await loginApi(credentials);
            // Login response only carries a token; hydrate the real profile
            // so `user` has a consistent shape (name/email) everywhere.
            const profile = await getmeApi();
            setUser(profile);
            return profile;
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

import { useContext } from "react";



const useAuth = () => {
    const usecontext = useContext(AuthContext);
    const { user, loading } = usecontext;
    
    
    const register = async (username, password) => {
        try {
           const response = await loginApi()
            setUser(response.data);
        } catch (error) {
            console.error("Error registering user:", error);
        }
    };

    return { user, loading, register };
};
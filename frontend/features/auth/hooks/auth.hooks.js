import { AuthContext } from "../context/auth.context";
import { useContext } from "react";
import { getmeApi, loginApi, logoutApi, registerApi } from "../services/auth.api";

 const useAuth = () => {
  const context = useContext(AuthContext);
  const { user, setUser, loading, setLoading } = context;

  
  const handleLogin = async ({ email, password }) => {
    setLoading(true);
    try {
      const response = await loginApi({ email, password });
      const me = await getmeApi();
      setUser(me);
      return response;
    } catch (e) {
      // Re-throw so the caller (Auth page) can show the error message
      throw new Error(e?.response?.data?.message || "Login failed", { cause: e });
    } finally {
      setLoading(false);
    }
  };
  const handleRegister = async ({ email, password, username }) => {
    setLoading(true);
    try {
      const response = await registerApi({ email, password, username });
      const me = await getmeApi();
      setUser(me);
      return response;
    } catch (e) {
      throw new Error(e?.response?.data?.message || "Could not create account", { cause: e });
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    setLoading(true);
    try {
      await logoutApi();
      setUser(null);
    } finally {
      setLoading(false);
    }
  };
  
  
  return {
    user,
    loading,
    handleLogin,
    handleRegister,
    handleLogout,
  };
};
export default useAuth;
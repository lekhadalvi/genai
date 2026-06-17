import { AuthContext } from "../context/auth.context";
import { useContext } from "react";
import {  loginApi, logoutApi,  registerApi } from "../services/auth.api";

 const useAuth = () => {
  const context = useContext(AuthContext);
  const { user, setUser, loading, setLoading } = context;

  
  const handleLogin = async ({ email, password }) => {
    setLoading(true);
    try {
      const response = await loginApi({ email, password });
      setUser(response.user);
      setLoading(false);
      return response
    } catch (e) {
      console.log(e);
    }
  };
  const handleRegister = async ({ email, password, username }) => {
    setLoading(true);
    try {
      const response = await registerApi({ email, password, username });
      setUser(response.message);
    } catch (e) {
      console.log(e);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    setLoading(true);
    await logoutApi();
    setUser(null);
    setLoading(false);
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
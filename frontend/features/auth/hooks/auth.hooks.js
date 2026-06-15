import { AuthContext } from "../context/auth.context";
import { useContext,  } from "react";
import {  Loginapi, Logoutapi, register } from "../services/auth.api";

export const useAuth = () => {
  const context = useContext(AuthContext);
  const { user, setuser, loading, setloading } = context;

  
  const handlelogin = async ({ email, password }) => {
    setloading(true);
    try {
      const response = await Loginapi({ email, password });
      setuser(response);
      setloading(false);
      return response
    } catch (e) {
      console.log(e);
    }
  };
  const handleRegister = async ({ email, password, username }) => {
    setloading(true);
    try {
      const reponse = await register({ email, password, username });
      setuser(reponse.message);
    } catch (e) {
      console.log(e);
    } finally {
      setloading(false);
    }
  };

  const handlelogout = async () => {
    setloading(true);
    const reponse = await Logoutapi();
    setuser(null);
    setloading(false);
  };
  
  
  return {
    user,
    loading,
    handlelogin,
    handleRegister,
    handlelogout,
  };
};

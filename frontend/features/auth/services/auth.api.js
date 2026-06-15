import { api } from "../../api";

export const registerApi = async ({ username, email, password }) => {
  
    const data = { username, email, password };
    const response = await api.post("/register", data);
    return response.data;
  
};

export const loginApi = async ({ email, password }) => {
 
    const data = { email, password };
    const response = await api.post("/login", data);
    return response.data;
  
};

export const logoutApi = async () => {
 
    const response = await api.post("/logout");
    return response.data;
  
};

export const getmeApi = async () => {
  
    const response = await api.get("/getme");
    return response.data;
 
};

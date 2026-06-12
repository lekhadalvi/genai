import { api } from "./api";


export const registerApi = async ({username, email,password}) =>{
    try{
        const data ={username, email, password}
        const reponse = await api.post("/auth/register", {
            data
        }); 
        return reponse.data;
    }
    catch(err){
        console.log(err);
    }
}



export const loginApi = async ({email, password}) =>{
    try{
        const data ={email, password}
        const reponse = await api.post("/auth/login", {
            data
        }); 
        return reponse.data;
    }
    catch(err){
        console.log(err);
    }
}



export const logoutApi = async () =>{
    try{
        const reponse = await api.post("/auth/logout");
        return reponse.data;
    }
    catch(err){
        console.log(err);
    }
}
const { createContext, useState, useEffect } = require("react");



export const AuthContext = createContext();

const[user, setUser] = useState(null);
const [loading, setLoading] = useState(true);

 useEffect(() => {
    const checkUser = async () => {
      try {
        const data = await getMe();
        console.log(data);
        setuser(data);
      } catch (e) {
        setuser(null);
      } finally {
        setloading(false);
      }
    };

    checkUser();
  }, []);

export const AuthProvider = ({ children }) =>{
    return (
        <AuthContext.Provider value={{ user, loading }}>
            {children}
        </auth/apiContext.Provider>
    )
}


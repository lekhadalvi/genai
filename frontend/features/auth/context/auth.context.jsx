const { createContext, useState, useEffect } = require("react");



export const AuthContext = createContext();

const[user, setUser] = useState(null);
const [loading, setLoading] = useState(true);

useEffect(() => {
    const fetchUser = async () => {
        try {
           
            await new Promise((resolve) => setTimeout(resolve, 1000));
            setUser({ id: 1, name: "John Doe" });
        } catch (error) {
            console.error("Error fetching user:", error);
        } finally {
            setLoading(false);
        }
    };

    fetchUser();
}, []);

export const AuthProvider = ({ children }) =>{
    return (
        <AuthContext.Provider value={{ user, loading }}>
            {children}
        </AuthContext.Provider>
    )
}


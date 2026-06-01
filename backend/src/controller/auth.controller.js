

const loginController = async (req, res) => {
    const {
        username,
        email,
        password
    } = req.body
    console.log(username, email, password);
    try {
        return res.status(200).json({ username, email, password });
    } catch (error) {
        return res.status(500).json({ message: "Internal server error" });
    }
};


const registerController = async (req, res) => {
    try {

    } catch (error) {

    }
};


module.exports = { loginController, registerController };

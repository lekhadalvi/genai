const bcrypt = require("bcrypt");
const User = require("../models/user.model")

const loginController = async (req, res) => {
    const {
        username,
        email,
        password
    } = req.body
   
    try {

        return res.status(200).json({ username, email, password });
    } catch (error) {
        return res.status(500).json({ message: "Internal server error" });
    }
};


const registerController = async (req, res) => {
    const {
        username,
        email,
        password
    } = req.body
    try {
        if (!username || !email || !password) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const  existingUser =  await User.findOne({email})
       if(existingUser){
        return res.status(409).json({message:"user already exists"})
       }
       const Password = await bcrypt.hash(password,10)

       const newUser = await User.create({
         username,
        email,
        password : Password
       })
       
       return res.status(200).json({message:"user created sucessfully", user: {
                id: newUser._id,
                username: newUser.username,
                email: newUser.email
            }})
    } catch (error) {
        return res.status(500).json({ message: "Internal server error" });
    }
};


module.exports = { loginController, registerController };

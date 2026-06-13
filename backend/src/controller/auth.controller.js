const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/user.model");
const Blacklist = require("../models/blacklist.models");



const registerController = async (req, res) => {
  const { username, email, password } = req.body;

  try {
    if (!username || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const existingUser = await User.findOne({
      $or: [{ username }, { email }],
    });

    if (existingUser) {
      return res
        .status(400)
        .json({ message: "Username or email already exists" });
    }

    const hash = await bcrypt.hash(password, 10);
    const user = await User.create({ username, email, password: hash });

    const token = jwt.sign(
      { id: user._id, username: user.username },
      process.env.JWT_SECRET,
      { expiresIn: "1h" },
    );

    res.cookie("token", token);
    res.status(201).json({
      message: "user registered successfully",
      token,
    });
  } catch (err) {
    console.error("Error registering user:", err);
    return res.status(500).json({ message: "Internal server error" });
  }
};

const loginController = async (req, res) => {
  const { email, password } = req.body;

  try {
    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { id: user._id, username: user.username },
      process.env.JWT_SECRET,
      { expiresIn: "1h" },
    );

    res.cookie("token", token);
    res.status(200).json({
      message: "user logged in successfully",
      token,
    });
  } catch (err) {
    console.error("Error logging in user:", err);
    return res.status(500).json({ message: "Internal server error" });
  }
};

const logoutController =async(req,res)=>{
  const token = req.cookies.token
  try {
    if(token){
      const blacklist_token = await Blacklist.create({token})
    }
    res.clearCookie("token")
    return res.status(200).json({message:"logout sucessfull"})
  } catch (error) {
    return res.status(500).json({message:"internal server error",error: error.message})
  }
}


 const getmeController = async(req,res) =>{
  const user = req.user.id
  try {
    if(!user){
       return res.status(404).json({message:"user not found"})

    }
    const findUser = await User.findById(user);
    return res.status(200).json({message:"user found",
      user : findUser._id,
      name : findUser.username,
      mail : findUser.email
    })
  } catch (error) {
     return res.status(500).json({message:"internal server error",error: error.message})
  }
 }

module.exports = { loginController, registerController,logoutController,getmeController };

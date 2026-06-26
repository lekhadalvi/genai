const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/user.model");
const Blacklist = require("../models/blacklist.models");

const isProd = process.env.NODE_ENV === "production";

// A real (cost-12) bcrypt hash used as a comparison target when the account
// doesn't exist, so login timing is constant regardless of whether the email
// is registered (prevents user-enumeration via response timing).
const DUMMY_HASH = "$2a$12$qPfUgsc4N95uVu5Nhe1ZTeT5jrjmErikVljI8OAnfwPGndnsTZv5i";

// Account-lockout tuning: after MAX_FAILED consecutive bad passwords the
// account is locked for LOCK_TIME, independent of (and complementary to) the
// IP-based rate limiter.
const MAX_FAILED_ATTEMPTS = Number(process.env.MAX_FAILED_ATTEMPTS) || 5;
const LOCK_TIME_MS = Number(process.env.LOCK_TIME_MINUTES || 15) * 60 * 1000;

const signToken = (user) =>
  jwt.sign(
    { id: user._id, username: user.username },
    process.env.JWT_SECRET,
    { expiresIn: "1h" }
  );

// Explicit cookie attributes so the token cookie is reliably stored and sent
// back on cross-origin XHR. In production (https, possibly cross-site) we need
// SameSite=None + Secure; in dev (http) those would prevent the cookie from
// being stored, so fall back to Lax without Secure.
const cookieOptions = {
  httpOnly: true,
  secure: isProd,
  sameSite: isProd ? "none" : "lax",
  maxAge: 60 * 60 * 1000, // 1h, matches JWT expiry
};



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

    const hash = await bcrypt.hash(password, 12);
    const user = await User.create({ username, email, password: hash });

    const token = signToken(user);

    res.cookie("token", token, cookieOptions);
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
    // Always run bcrypt.compare (even when the user doesn't exist) against a
    // dummy hash so response timing doesn't reveal whether an email is
    // registered (user-enumeration via timing).
    if (!user) {
      await bcrypt.compare(password, DUMMY_HASH);
      return res.status(401).json({ message: "Invalid credentials" });
    }

    // Enforce the cooldown window if the account is currently locked.
    if (user.isLocked) {
      const retryAfter = Math.ceil((user.lockUntil.getTime() - Date.now()) / 1000);
      res.set("Retry-After", String(retryAfter));
      return res.status(429).json({
        message: `Account temporarily locked due to too many failed attempts. Try again in ${Math.ceil(
          retryAfter / 60
        )} minute(s).`,
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      // Increment failure counter; lock the account once the threshold is hit.
      user.failedLoginAttempts += 1;
      if (user.failedLoginAttempts >= MAX_FAILED_ATTEMPTS) {
        user.lockUntil = new Date(Date.now() + LOCK_TIME_MS);
        user.failedLoginAttempts = 0;
      }
      await user.save();
      return res.status(401).json({ message: "Invalid credentials" });
    }

    // Successful login: clear any accumulated failure state.
    if (user.failedLoginAttempts !== 0 || user.lockUntil) {
      user.failedLoginAttempts = 0;
      user.lockUntil = null;
      await user.save();
    }

    const token = signToken(user);

    res.cookie("token", token, cookieOptions);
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
    res.clearCookie("token", {
      httpOnly: cookieOptions.httpOnly,
      secure: cookieOptions.secure,
      sameSite: cookieOptions.sameSite,
    })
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
    if(!findUser){
       return res.status(404).json({message:"user not found"})
    }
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

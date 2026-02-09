const express = require("express");
const { User } = require("../model/auth");
const { validateLogin, validateSignup } = require("../lib/utils");
const { AuthMiddleware } = require("../middleware/auth");

const authRouter = express.Router();

const normalizeEmail = (v) => (v || "").toString().trim().toLowerCase();

authRouter.post("/signup", async (req, res) => {
  try {
    console.log("REQ BODY:", req.body);
    validateSignup(req);

    const { name, email, password, role, restaurantName } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res
        .status(409)
        .json({ message: "User already exists with this email" });
    }

    // Only allow known roles; default to 'user' for anything unexpected.
    const allowedRoles = ["user", "admin", "superadmin"];
    const safeRole = allowedRoles.includes(role) ? role : "user";

    // Create user with plain password; model pre-save will hash it
    const newUser = await User.create({ 
      name, 
      email, 
      password, 
      role: safeRole,
      restaurantName: (safeRole === "admin" || safeRole === "superadmin") ? restaurantName : null,
    });

    res.status(201).json({
      message: "User created successfully",
      data: newUser,
    });
  } catch (error) {
    console.error("SIGNUP ERROR ❌", error);
    res.status(500).json({
      message: "Signup failed",
      error: error.message,
    });
  }
});

authRouter.post("/login", async (req, res) => {
  try {
    console.log("LOGIN BODY:", req.body);

    const validation = validateLogin(req);
    if (!validation.valid) {
      return res.status(400).json({ message: validation.message });
    }

    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({
        message: "Invalid email or password",
      });
    }

    const isPasswordMatch = await user.validatePassword(password);
    if (!isPasswordMatch) {
      return res.status(400).json({
        message: "Invalid email or password",
      });
    }

    const token = user.getJwt();

    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 24 * 60 * 60 * 1000,
    });

    // ✅ Effective role (same rule as middleware)
    const superAdminEmail = normalizeEmail(process.env.SUPERADMIN_EMAIL);
    let effectiveRole = user.role || "user";

    if (effectiveRole === "superadmin") {
      const userEmail = normalizeEmail(user.email);
      if (!superAdminEmail || userEmail !== superAdminEmail) {
        effectiveRole = "user";
      }
    }

    res.status(200).json({
      message: "User logged in successfully",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: effectiveRole, // ✅ return effective role
        restaurantName: user.restaurantName, // ✅ return restaurant name
      },
    });
  } catch (error) {
    console.error("LOGIN ERROR ❌", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

// ✅ Check if user is logged in (cookie JWT)
authRouter.get("/me", AuthMiddleware, async (req, res) => {
  try {
    const user = req.user;

    return res.status(200).json({
      message: "Authenticated",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: req.userRole || user.role || "user", // ✅ effective role
        restaurantName: user.restaurantName, // ✅ return restaurant name
      },
    });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
});

authRouter.post("/logout", (req, res) => {
  try {
    res.cookie("token", null, {
      expires: new Date(Date.now() * 0),
    });

    res.json("Logout Successfully !");
  } catch (error) {
    res.status(400).json({ message: "Bad Request", error: error.message });
  }
});

module.exports = {
  authRouter,
};

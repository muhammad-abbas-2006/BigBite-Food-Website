const jwt = require("jsonwebtoken");
const { User } = require("../model/auth");

const normalizeEmail = (v) => (v || "").toString().trim().toLowerCase();

const AuthMiddleware = async (req, res, next) => {
  try {
    const { token } = req.cookies;

    if (!token) {
      throw new Error("Unauthorized Access ! Please login first.");
    }

    const decoded = jwt.verify(token, process.env.SECRET_KEY);
    const { id } = decoded;

    const user = await User.findById(id);

    if (!user) {
      throw new Error("User not found");
    }

    // ✅ Effective role: superadmin allowed ONLY if email matches SUPERADMIN_EMAIL
    const superAdminEmail = normalizeEmail(process.env.SUPERADMIN_EMAIL);
    let effectiveRole = user.role || "user";

    if (effectiveRole === "superadmin") {
      const userEmail = normalizeEmail(user.email);
      if (!superAdminEmail || userEmail !== superAdminEmail) {
        effectiveRole = "user";
      }
    }

    req.user = user;
    req.userRole = effectiveRole;

    next();
  } catch (error) {
    return res
      .status(401)
      .send({ message: "Unauthorized", error: error.message });
  }
};

module.exports = {
  AuthMiddleware,
};

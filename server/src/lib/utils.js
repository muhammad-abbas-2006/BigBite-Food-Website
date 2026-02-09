const validator = require("validator");

function validateSignup(req) {
  const { name, email, password } = req.body;

  if (!name || name.trim().length < 3) {
    return { valid: false, message: "Name must be at least 3 characters" };
  }

  if (!email || !validator.isEmail(email)) {
    return { valid: false, message: "Please enter a valid email address" };
  }

  if (!password || !validator.isStrongPassword(password)) {
    return {
      valid: false,
      message:
        "Password must be at least 8 characters long and include uppercase, lowercase, number, and symbol",
    };
  }

  return { valid: true };
}

function validateLogin(req) {
  const { email, password } = req.body;

  if (!email || !validator.isEmail(email)) {
    return { valid: false, message: "Please enter a valid email address" };
  }

  // 🔥 LOGIN SHOULD ONLY CHECK EXISTENCE
  if (!password) {
    return { valid: false, message: "Password is required" };
  }

  return { valid: true };
}

module.exports = {
  validateSignup,
  validateLogin,
};

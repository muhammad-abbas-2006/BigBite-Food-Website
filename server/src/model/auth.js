const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: { type: String, required: true },

    // ✅ NEW: Role for authorization
    // Default users are "user". Only trusted users should be promoted to admin/superadmin.
    role: {
      type: String,
      enum: ["user", "admin", "superadmin"],
      default: "user",
    },

    // ✅ NEW: Restaurant name for admins
    restaurantName: {
      type: String,
      trim: true,
      default: null,
    },
  },
  { timestamps: true },
);

// 🔐 HASH PASSWORD (FIXED)
userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;
  this.password = await bcrypt.hash(this.password, 10);
});

// 🔍 PASSWORD CHECK
userSchema.methods.validatePassword = function (password) {
  return bcrypt.compare(password, this.password);
};

// 🔑 JWT
userSchema.methods.getJwt = function () {
  return jwt.sign({ id: this._id }, process.env.SECRET_KEY, {
    expiresIn: "1d",
  });
};

module.exports = {
  User: mongoose.model("User", userSchema),
};

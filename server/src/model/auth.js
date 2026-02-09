import mongoose from "mongoose";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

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

    //Role for auth
    role: {
      type: String,
      enum: ["user", "admin", "superadmin"],
      default: "user",
    },

    restaurantName: {
      type: String,
      trim: true,
      default: null,
    },
  },
  { timestamps: true },
);

//  HASH PASSWORD BEFORE SAVE
userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;
  this.password = await bcrypt.hash(this.password, 10);
});

//  PASSWORD CHECK
userSchema.methods.validatePassword = function (password) {
  return bcrypt.compare(password, this.password);
};

// JWT
userSchema.methods.getJwt = function () {
  return jwt.sign({ id: this._id }, process.env.SECRET_KEY, {
    expiresIn: "1d",
  });
};

const User = mongoose.model("User", userSchema);

export { User };

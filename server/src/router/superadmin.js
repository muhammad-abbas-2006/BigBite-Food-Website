const express = require("express");
const { User } = require("../model/auth");
const { AuthMiddleware } = require("../middleware/auth");
const { RequireRole } = require("../middleware/role");

const superAdminRouter = express.Router();

const normalizeEmail = (v) => (v || "").toString().trim().toLowerCase();

superAdminRouter.get(
  "/users",
  AuthMiddleware,
  RequireRole(["superadmin"]),
  async (req, res) => {
    try {
      const users = await User.find({})
        .select("_id name email role createdAt updatedAt")
        .sort({ createdAt: -1 });

      return res.status(200).json({
        message: "Users fetched successfully",
        users: users.map((u) => ({
          id: u._id,
          name: u.name,
          email: u.email,
          role: u.role || "user",
          createdAt: u.createdAt,
          updatedAt: u.updatedAt,
        })),
      });
    } catch (error) {
      return res.status(500).json({
        message: "Failed to fetch users",
        error: error.message,
      });
    }
  },
);

superAdminRouter.get(
  "/admins",
  AuthMiddleware,
  RequireRole(["superadmin"]),
  async (req, res) => {
    try {
      const admins = await User.find({ role: "admin" })
        .select("_id name email role createdAt updatedAt")
        .sort({ createdAt: -1 });

      return res.status(200).json({
        message: "Admins fetched successfully",
        admins: admins.map((u) => ({
          id: u._id,
          name: u.name,
          email: u.email,
          role: u.role || "user",
          createdAt: u.createdAt,
          updatedAt: u.updatedAt,
        })),
      });
    } catch (error) {
      return res.status(500).json({
        message: "Failed to fetch admins",
        error: error.message,
      });
    }
  },
);

superAdminRouter.patch(
  "/users/:id/role",
  AuthMiddleware,
  RequireRole(["superadmin"]),
  async (req, res) => {
    try {
      const { id } = req.params;
      const { role } = req.body;

      // ✅ Only allow promoting/demoting between user/admin
      const allowed = ["user", "admin"];
      if (!allowed.includes(role)) {
        return res.status(400).json({
          message: "Invalid role",
          error: 'Role must be "user" or "admin"',
        });
      }

      const user = await User.findById(id);
      if (!user) {
        return res.status(404).json({
          message: "User not found",
        });
      }

      // ✅ Protect the single superadmin account from being modified by API
      const superAdminEmail = normalizeEmail(process.env.SUPERADMIN_EMAIL);
      if (superAdminEmail && normalizeEmail(user.email) === superAdminEmail) {
        return res.status(403).json({
          message: "Forbidden",
          error: "You cannot modify the superadmin account.",
        });
      }

      user.role = role;
      await user.save();

      return res.status(200).json({
        message: "User role updated successfully",
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role || "user",
        },
      });
    } catch (error) {
      return res.status(500).json({
        message: "Failed to update role",
        error: error.message,
      });
    }
  },
);

module.exports = { superAdminRouter };

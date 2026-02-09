const RequireRole = (allowedRoles = []) => {
  return (req, res, next) => {
    try {
      const user = req.user;

      if (!user) {
        return res.status(401).send({
          message: "Unauthorized",
          error: "Login required",
        });
      }

      // ✅ Prefer effective role from AuthMiddleware
      const role = req.userRole || user.role || "user";

      if (!allowedRoles.includes(role)) {
        return res.status(403).send({
          message: "Forbidden",
          error: "You do not have permission to perform this action.",
        });
      }

      next();
    } catch (error) {
      return res.status(500).send({
        message: "Server error",
        error: error.message,
      });
    }
  };
};

module.exports = { RequireRole };

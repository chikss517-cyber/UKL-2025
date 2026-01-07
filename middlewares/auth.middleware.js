import jwt from "jsonwebtoken";

export const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) return res.status(401).json({ message: "No token provided" });

  jwt.verify(token, process.env.JWT_SECRET || "rahasia123", (err, user) => {
    if (err) return res.status(403).json({ message: "Invalid token" });
    req.user = user; // user = { userId, role }
    next();
  });
};

export const authorizeAdminOrKasir = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  if (req.user.role === "admin" || req.user.role === "kasir") {
    return next();
  }

  return res.status(403).json({ message: "Access denied. Admin or Kasir only." });
};

import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "eshop_super_secret_jwt_key_2026";

export const requireAuth = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    return res.status(401).json({ status: false, msg: "Authentification requise. Aucun jeton fourni." });
  }

  const token = authHeader.split(" ")[1];
  if (!token) {
    return res.status(401).json({ status: false, msg: "Authentification requise. Format de jeton invalide." });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ status: false, msg: "Jeton d'authentification invalide ou expiré." });
  }
};

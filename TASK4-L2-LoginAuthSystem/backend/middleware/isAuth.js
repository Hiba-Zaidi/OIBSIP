
import jwt from "jsonwebtoken";

const isAuth = async (req, res, next) => {
  try {
    const token = req.cookies?.token;

    if (!token) {
      return res.status(401).json({
        message: "User is not logged in. Token missing."
      });
    }

    const verifyToken = jwt.verify(token, process.env.JWT_SECRET);

    req.userId = verifyToken.userId;

    next();

  } catch (error) {
    return res.status(401).json({
      message: "Invalid or expired token"
    });
  }
};

export const optionalAuth = (req, res, next) => {
  if (!req.cookies?.token) {
    req.userId = null;
    return next();
  }

  return isAuth(req, res, next);
};

export default isAuth;

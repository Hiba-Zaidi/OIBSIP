
import express from "express";
import { getCurrentUser } from "../controller/user.controller.js";
import { optionalAuth } from "../middleware/isAuth.js";

const userRouter = express.Router();

// Temporary test route
userRouter.get("/test", (req, res) => {
  res.status(200).send("User route working!");
});

// Actual authenticated route
userRouter.get("/currentuser", optionalAuth, getCurrentUser);

export default userRouter;

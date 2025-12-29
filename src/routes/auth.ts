import { Router } from "express";
import { AuthManager } from "../controllers/auth.controller";

const authRouter = Router();

authRouter.get("/me", AuthManager.checkLoginController);
authRouter.post("/register", AuthManager.registerController);
authRouter.post("/login", AuthManager.loginController);

export default authRouter;

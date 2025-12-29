import type { Request, Response } from "express";
import { AuthManagerService } from "../services/auth.service";

export class AuthManager {
  static async registerController(req: Request, res: Response) {
    try {
      const { name, email, username, password } = req.body;
      const user = await AuthManagerService.registerService({
        name,
        email,
        username,
        password,
      });

      res
        .status(200)
        .json({ success: true, msg: "Here is the user", data: user });
    } catch (error) {
      throw error;
    }
  }

  static async loginController(req: Request, res: Response) {
    try {
      const { username, password } = req.body;
      const user = await AuthManagerService.loginService({
        username,
        password,
      });

      req.session.user = {
        id: user.id,
        email: user.email
      };

      res
        .status(200)
        .json({ success: true, msg: "Here is the user", data: user });
    } catch (error) {
      throw error;
    }
  }

  static async checkLoginController(req: Request, res: Response) {
    try {
      if (!req.session.user) {
        return res.status(401).json({ success: false, msg: "Unauthenticated" });
      }

      res
        .status(200)
        .json({
          success: true,
          msg: "Authenticated",
          data: req.session.user.email,
        });
    } catch (error) {
      throw error;
    }
  }
}

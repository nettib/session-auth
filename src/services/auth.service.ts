import { z } from "zod";
import { prisma } from "../../prisma/lib/prisma";
import userSchema from "../utils/schemas";

type registerInput = z.infer<typeof userSchema>;
type loginInput = Pick<registerInput, "username" | "password">;

export class AuthManagerService {
  static async registerService({
    name,
    email,
    username,
    password,
  }: registerInput) {
    try {
      const user = await prisma.user.create({
        data: {
          name,
          email,
          username,
          password,
        },
      });

      return user;
    } catch (error) {
      throw error;
    }
  }

  static async loginService({ username, password }: loginInput) {
    try {
      const user = await prisma.user.findUnique({ where: { username } });

      if (!user || user.password !== password) {
        const err = new Error("Invalid credentials") as Error & { status: number};
        // const err: Error & { status?: number} = new Error("Invalid credentials");
        err.status = 401;
        throw err;
      } 

      const { password: _, ...safeUser } = user;
      
      return safeUser;

    } catch (error) {
      throw error;
    }
  }
}

import { config } from "dotenv";

config({ path: ".env" });

export const { PORT=5000, database_url } = process.env;

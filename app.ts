import express from "express";
import router from "./src/routes/index";
import session from "express-session";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(
  session({
    secret: "session-auth-super-key", 
    resave: false,             
    saveUninitialized: false,  
    cookie: {
      httpOnly: true,          
      maxAge: 1000 * 60 * 60,  
    },
  })
);


app.use("/api/v1", router);

export default app;
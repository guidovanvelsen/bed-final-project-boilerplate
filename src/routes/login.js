import { Router } from "express";
import login from "../services/auth/login.js";
import { validateLogin } from "../middleware/validateLogin.js";

const router = Router();
const secretKey = process.env.AUTH_SECRET_KEY || "my-secret-key";

// POST Returns a token upon a successful user login
router.post("/", validateLogin, async (req, res, next) => {
  try {
    const { username, password } = req.body;
    const token = await login(username, password);
    
    console.log("datakey", secretKey);

    if (!token) {
      res.status(401).json({ message: "Invalid credentials!" });
    } else {
      res.status(200).json({ message: "Successfully logged in!", token });
    }
  } catch (error) {
    next(error);
  }
});

export default router;

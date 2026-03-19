import { Router } from "express";
import { register, login, refresh, logout } from "../controllers/auth.controller";
import { body } from "express-validator";
import { validate } from "../middleware/validate";



const router = Router();
router.post(
  "/register",
  [
    body("email").isEmail(),
    body("password").isLength({ min: 6 }),
  ],
  validate,
  register
);
router.post("/login", login);
router.post("/refresh", refresh);
router.post("/logout", logout);

export default router;

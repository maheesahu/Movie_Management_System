import express from "express";
import { registerUser, loginUser, refreshUser, logoutUser } from "../controllers/auth.controller.js";
import registerUserValidateMiddleware from "../middlewares/registerUserValidate.middleware.js";
import loginUserValidateMiddleware from "../middlewares/loginUserValidate.middleware.js";
import authenticate from "../middlewares/auth.middleware.js";

const router = express.Router();

router.post('/register', registerUserValidateMiddleware, registerUser);

router.post('/login', loginUserValidateMiddleware, loginUser);

router.post('/refresh', refreshUser);

router.post('/logout', logoutUser);

router.get('/profile', authenticate, (req, res) => {
    res.status(200).json({ message: 'Protected profile data', user: req.user });
});

export default router;
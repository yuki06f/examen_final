import type { Request, Response } from "express";
import { comparePassword, hashPassword } from "../utils/password.util.ts";
import { User } from "../models/index.ts";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();
const jwtSecret = process.env.JWT_SECRET!;
const refreshSecret = process.env.REFRESH_SECRET!;

export class AuthController {
    public async register(req: Request, res: Response) {
        try {
        const { name, lastName, email, password, age } = req.body;
        const exists = await User.findOne({ where: { email } });
        if (exists) {
            return res.status(409).json({ message: "user already exists" });
        }
        const hash = await hashPassword(password);
        await User.create({ name, lastName, email, password: hash, age });
        return res.status(201).json({ message: "user created" });
        } catch (error) {
        console.log("internal server error" + error);
        return res.status(500).json({ message: "internal server error" });
        }
    }

    public async login(req: Request, res: Response) {
        try {
        const { email, password } = req.body;
        const user = await User.findOne({ where: { email } });
        if (!user || !(await comparePassword(password, user.password))) {
            return res.status(401).json({ message: "invalid credentials" });
        }
        if (!user.isActive) {
            return res.status(403).json({ message: "your account is inactive" });
        }
        const token = jwt.sign({ userId: user.id, name: user.name }, jwtSecret, { expiresIn: "1h" });
        const refreshToken = jwt.sign({ userId: user.id }, refreshSecret, { expiresIn: "72h" });
        user.refreshToken = refreshToken;
        await user.save();

        return res.status(200).json({ token, refreshToken });
        } catch (error) {
        console.log("internal server error" + error);
        return res.status(500).json({ message: "internal server error" });
        }
    }
}
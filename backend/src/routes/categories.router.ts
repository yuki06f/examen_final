import { Router } from "express";
import { CategoryController } from "../controllers/categories.controller.ts";

export class CategoryRoutes {
    static get router(): Router {
        const router = Router();
        const categoryController = new CategoryController();
        router.post("/", categoryController.createCategory);
        router.get("/", categoryController.getCategories)
        return router;
    }
}
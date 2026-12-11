import { Router } from "express";
import { ProductRoutes } from "./products.routes.ts";
import { AuthRoutes } from "./auth.router.ts";
import { CategoryRoutes } from "./categories.router.ts";

export class AppRoutes {
    static get router(): Router {
        const router = Router();
        router.use("/v1/auth", AuthRoutes.router);
        router.use("/v1/products", ProductRoutes.router);
        router.use("/v1/categories", CategoryRoutes.router);
        return router;
    }
}
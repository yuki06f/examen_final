import type { Request, Response } from "express";
import { Product } from "../models/index.ts";

export class ProductController {
    public async getProducts(req: Request, res: Response) {
        try {
        const limit = Number(req.query.limit ?? 10);
        const page = Number(req.query.page ?? 1);
        const offset = (page - 1) * limit;
        const where = { isActive: true };

        const products = await Product.findAll({ where, limit, offset, order: [["id", "ASC"]] });
        const count = await Product.count({ where });

        return res.status(200).json({ data: products, limit, page, count });
        } catch (error) {
        console.log("internal server error" + error);
        return res.status(500).json({ message: "internal server error" });
        }
    }

    public async getProductById(req: Request, res: Response) {
        try {
        const id = Number(req.params.id);
        const product = await Product.findByPk(id);
        if (!product || !product.isActive) {
            return res.status(404).json({ message: "product not found" });
        }
        return res.status(200).json(product);
        } catch (error) {
        console.log("internal server error" + error);
        return res.status(500).json({ message: "internal server error" });
        }
    }
}
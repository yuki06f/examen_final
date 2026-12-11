import type { Request, Response } from "express"
import { Category } from "../models/index.ts"

export class CategoryController {
    public createCategory = async (req: Request, res: Response) => {
        try {
        const { name, description } = req.body

        if (typeof name !== "string" || typeof description !== "string") {
            return res.status(400).json({ message: "name and description must be strings" })
        }

        const cleanName = name.trim()
        const cleanDescription = description.trim()

        if (cleanName.length < 1 || cleanName.length > 255) {
            return res.status(400).json({ message: "name must be between 1 and 255 chars" })
        }

        if (cleanDescription.length < 1) {
            return res.status(400).json({ message: "description is required and cant be empty" })
        }

        const created = await Category.create({
            name: cleanName,
            description: cleanDescription,
        })

        return res.status(201).json({
            id: created.id,
            name: created.name,
            description: created.description,
        })
        } catch (er: any) {
        console.log("internal server error" + er)
        if (er?.name === "SequelizeUniqueConstraintError") {
            return res.status(409).json({ message: "category name already exists" })
        }
        return res.status(500).json({ message: "internal server error" })
        }
    }

    public getCategories = async (req: Request, res: Response) => {
        try {
        const rawPage = req.query.page
        const rawLimit = req.query.limit

        let page = 1
        let limit = 10

        if (rawPage !== undefined) {
            const parsedPage = Number(rawPage)
            if (!Number.isInteger(parsedPage) || parsedPage < 1) {
            return res.status(400).json({ message: "page must be an integer greater than 0" })
            }
            page = parsedPage
        }

        if (rawLimit !== undefined) {
            const parsedLimit = Number(rawLimit)
            if (!Number.isInteger(parsedLimit) || parsedLimit < 1) {
            return res.status(400).json({ message: "limit must be an integer greater than 0" })
            }
            limit = parsedLimit
        }

        const offset = (page - 1) * limit

        const { rows, count } = await Category.findAndCountAll({
            attributes: ["id", "name", "description"],
            order: [["id", "ASC"]],
            limit,
            offset,
        })

        const total = count
        const totalPages = total === 0 ? 0 : Math.ceil(total / limit)

        return res.status(200).json({
            categories: rows,
            page,
            limit,
            total,
            totalPages,
        })
        } catch (er) {
        console.log("internal server error" + er)
        return res.status(500).json({ message: "internal server error" })
        }
    }
}
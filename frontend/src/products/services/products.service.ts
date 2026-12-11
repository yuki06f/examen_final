import { client } from "../../conf/axios";
import type { PaginationProducts } from "../types/Product";

export const getProducts = async ({ limit = 8, page = 1 }) => {
    try {
        const response = await client.get<PaginationProducts>("/products", {
        params: { page, limit },
        });
        if (response.status !== 200) return null;
        return response.data;
    } catch (error) {
        console.log(error);
        return null;
    }
};
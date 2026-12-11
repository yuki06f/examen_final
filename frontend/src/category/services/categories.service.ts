import { client } from "../../conf/axios";
import type { CategoriesResponse } from "../types/Category";

export const getCategories = async (page = 1, limit = 4) : Promise<CategoriesResponse> => {
        const response = await client.get<CategoriesResponse>("/categories", {
        params: { page, limit },
        });
        
        return response.data;
};
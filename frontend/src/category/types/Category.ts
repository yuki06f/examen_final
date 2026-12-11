export type Category = {
    id: number;
    name: string;
    description: string;
};

export type CategoriesResponse = {
    categories: Category[],
    page: number;
    limit: number;
    total: number;
    totalPages: number;
};
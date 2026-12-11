export type Product = {
    id: number;
    name: string;
    description: string;
    price: number;
    stock: number;
    imageUrl: string | null;
    isActive: boolean;
};

export type PaginationProducts = {
    data: Product[];
    limit: number;
    page: number;
    count: number;
};
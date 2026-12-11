import type { Product } from "../types/Product";

type ProductCardProps = {
    product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
    return (
        <article>
        <div>
            {product.imageUrl && (
            <img src={product.imageUrl} className="w-full object-cover rounded-lg mb-2 mt-4" />
            )}
            <h3 className="font-bold text-lg">{product.name}</h3>
            <p className="text-sm text-slate-600">{product.description}</p>
        </div>
        <p className="mt-3 font-semibold">${product.price}</p>
        </article>
    );
}
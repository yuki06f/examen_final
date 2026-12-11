import type { Product } from "../types/Product";
import ProductCard from "./ProductCard";

type ProductContainerProps = {
    title: string;
    products: Product[];
};

export default function ProductContainer({ title, products }: ProductContainerProps) {
    return (
        <section id="productos" className=" bg-slate-100 p-6 my-6">
        <h2 className="text-2xl mb-4 font-bold">{title}</h2>
        <div className="grid-cols-1 gap-4">
            {products.map((p) => (
            <ProductCard key={p.id} product={p} />
            ))}
        </div>
        </section>
    );
}
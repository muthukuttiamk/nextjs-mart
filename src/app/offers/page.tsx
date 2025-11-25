import type { Metadata } from "next";
import { ProductCard } from "@/components/product/product-card";
import { getProductsOnSale } from "@/lib/api/products";

export const metadata: Metadata = {
    title: "Special Offers - AtoZ Mart",
    description: "Get the best deals on fresh groceries and daily essentials",
};

export default function OffersPage() {
    const dealsProducts = getProductsOnSale(50);

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="bg-gradient-to-r from-accent to-primary text-white rounded-lg p-8 mb-8">
                <h1 className="text-4xl font-heading font-bold mb-4">Special Offers</h1>
                <p className="text-lg">Save big on your favorite products!</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
                {dealsProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </div>
    );
}

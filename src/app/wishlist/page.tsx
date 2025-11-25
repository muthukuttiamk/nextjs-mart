"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/product/product-card";
import { useWishlistStore } from "@/store/wishlist-store";

export default function WishlistPage() {
    const { items, clearWishlist } = useWishlistStore();

    if (items.length === 0) {
        return (
            <div className="container mx-auto px-4 py-16 text-center">
                <span className="text-6xl mb-4 block">❤️</span>
                <h1 className="text-2xl font-heading font-bold mb-4">Your Wishlist is Empty</h1>
                <p className="text-neutral-lightGray mb-6">Save your favorite products here!</p>
                <Link href="/">
                    <Button variant="primary">Start Shopping</Button>
                </Link>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="flex items-center justify-between mb-8">
                <h1 className="text-3xl font-heading font-bold">My Wishlist</h1>
                <Button variant="outline" onClick={clearWishlist}>
                    Clear Wishlist
                </Button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
                {items.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </div>
    );
}

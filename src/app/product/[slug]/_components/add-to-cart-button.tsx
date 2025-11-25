"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/store/cart-store";
import { useWishlistStore } from "@/store/wishlist-store";
import type { Product } from "@/types/product";

interface AddToCartButtonProps {
    product: Product;
}

export function AddToCartButton({ product }: AddToCartButtonProps) {
    const [quantity, setQuantity] = useState(1);
    const addToCart = useCartStore((state) => state.addItem);
    const toggleWishlist = useWishlistStore((state) => state.toggleItem);
    const isInWishlist = useWishlistStore((state) => state.isInWishlist(product.id));

    const handleAddToCart = () => {
        addToCart(product, quantity);
        // Show toast notification (to be implemented)
    };

    const handleToggleWishlist = () => {
        toggleWishlist(product);
    };

    return (
        <div className="space-y-4">
            <div className="flex items-center gap-4">
                <div className="flex items-center border border-border rounded-md">
                    <button
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="px-4 py-2 hover:bg-background-mint"
                    >
                        -
                    </button>
                    <span className="px-4 py-2 border-x border-border">{quantity}</span>
                    <button
                        onClick={() => setQuantity(quantity + 1)}
                        className="px-4 py-2 hover:bg-background-mint"
                    >
                        +
                    </button>
                </div>
            </div>

            <div className="flex gap-4">
                <Button
                    variant="primary"
                    size="lg"
                    className="flex-1"
                    onClick={handleAddToCart}
                    disabled={!product.inStock}
                >
                    Add to Cart
                </Button>
                <Button
                    variant="outline"
                    size="lg"
                    onClick={handleToggleWishlist}
                >
                    {isInWishlist ? "❤️" : "🤍"}
                </Button>
            </div>
        </div>
    );
}

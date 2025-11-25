"use client";

import Link from "next/link";
import { useState } from "react";
import type { Product } from "@/types/product";
import { useCartStore } from "@/store/cart-store";
import { useWishlistStore } from "@/store/wishlist-store";
import { formatCurrency } from "@/lib/utils/cn";

interface ProductCardProps {
    product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
    const [isHovered, setIsHovered] = useState(false);
    const addItem = useCartStore((state) => state.addItem);
    const { items: wishlistItems, toggleItem } = useWishlistStore();
    const isInWishlist = wishlistItems.some((item) => item.id === product.id);

    const handleAddToCart = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        addItem(product);
    };

    const handleToggleWishlist = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        toggleItem(product);
    };

    const categoryEmojis: Record<string, string> = {
        "Vegetables & Fruits": "🥬",
        "Dairy & Bakery": "🥛",
        "Grocery & Staples": "🌾",
        "Oils & Masalas": "🌶️",
        "Snacks & Biscuits": "🍪",
        "Beverages": "🥤",
        "Personal Care": "🧴",
        "Baby Products": "👶",
        "Household Items": "🧹",
        "Meat & Frozen": "🍗",
        "Health & Wellness": "💊"
    };

    const hasDiscount = product.originalPrice > product.price;
    const discountPercent = hasDiscount ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : 0;

    return (
        <Link href={`/product/${product.slug}`}>
            <div
                className="group relative bg-white rounded-xl border border-gray-200 overflow-hidden transition-all duration-300 hover:shadow-2xl hover:border-blue-300 hover:-translate-y-2 h-full flex flex-col"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
            >
                {/* Top gradient line */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-orange-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Wishlist Button */}
                <button
                    onClick={handleToggleWishlist}
                    className={`absolute top-3 right-3 z-10 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 ${isInWishlist
                            ? 'bg-red-50 scale-110'
                            : 'bg-white/90 backdrop-blur hover:bg-white'
                        } shadow-lg hover:scale-110`}
                >
                    <svg width="18" height="18" viewBox="0 0 16 14" fill="none">
                        <path
                            d="M8 13.25l-1.45-1.32C2.4 8.48 0 6.37 0 3.75 0 1.64 1.64 0 3.75 0c1.17 0 2.3.57 3.25 1.47C7.95.57 9.08 0 10.25 0 12.36 0 14 1.64 14 3.75c0 2.62-2.4 4.73-6.55 8.18L8 13.25z"
                            fill={isInWishlist ? "#ef4444" : "none"}
                            stroke={isInWishlist ? "#ef4444" : "#9ca3af"}
                            strokeWidth="1.5"
                        />
                    </svg>
                </button>

                {/* Product Image */}
                <div className="relative bg-gradient-to-br from-gray-50 to-gray-100 p-6" style={{ aspectRatio: '1/1' }}>
                    <div className="w-full h-full flex items-center justify-center">
                        <span className={`text-8xl transition-transform duration-300 ${isHovered ? 'scale-110' : 'scale-100'}`}>
                            {categoryEmojis[product.category] || "📦"}
                        </span>
                    </div>

                    {/* Badges */}
                    <div className="absolute top-3 left-3 flex flex-col gap-2">
                        {hasDiscount && (
                            <div className="bg-gradient-to-r from-red-500 to-red-600 text-white px-2.5 py-1 rounded-lg text-xs font-bold shadow-lg">
                                {discountPercent}% OFF
                            </div>
                        )}
                        {!product.inStock && (
                            <div className="bg-gray-900 text-white px-2.5 py-1 rounded-lg text-xs font-bold shadow-lg">
                                OUT OF STOCK
                            </div>
                        )}
                    </div>
                </div>

                {/* Product Info */}
                <div className="p-4 flex-1 flex flex-col">
                    {/* Product Name */}
                    <h3 className="text-sm font-semibold text-gray-900 mb-2 line-clamp-2 leading-snug group-hover:text-blue-600 transition-colors min-h-[2.5rem]">
                        {product.name}
                    </h3>

                    {/* Rating & Reviews */}
                    <div className="flex items-center gap-2 mb-3">
                        <div className="flex items-center gap-1 bg-green-600 text-white px-2 py-0.5 rounded-md text-xs font-semibold">
                            <span>{product.rating}</span>
                            <svg width="12" height="12" viewBox="0 0 20 20" fill="currentColor">
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                        </div>
                        <span className="text-xs text-gray-500">
                            ({product.reviews.toLocaleString()})
                        </span>
                    </div>

                    {/* Price */}
                    <div className="mb-4">
                        <div className="flex items-baseline gap-2 flex-wrap">
                            <span className="text-xl font-bold text-gray-900">
                                {formatCurrency(product.price)}
                            </span>
                            {hasDiscount && (
                                <>
                                    <span className="text-sm text-gray-500 line-through">
                                        {formatCurrency(product.originalPrice)}
                                    </span>
                                    <span className="text-xs font-semibold text-green-600">
                                        Save {formatCurrency(product.originalPrice - product.price)}
                                    </span>
                                </>
                            )}
                        </div>
                    </div>

                    {/* Add to Cart Button */}
                    <button
                        onClick={handleAddToCart}
                        disabled={!product.inStock}
                        className={`w-full py-3 rounded-lg font-semibold text-sm transition-all duration-300 mt-auto ${product.inStock
                                ? 'bg-gradient-to-r from-orange-500 to-orange-600 text-white hover:from-orange-600 hover:to-orange-700 hover:shadow-lg hover:scale-105 active:scale-100'
                                : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                            }`}
                    >
                        {product.inStock ? (
                            <span className="flex items-center justify-center gap-2">
                                <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                                </svg>
                                Add to Cart
                            </span>
                        ) : (
                            'Out of Stock'
                        )}
                    </button>
                </div>

                {/* Quick View Overlay (appears on hover) */}
                <div className={`absolute inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0 pointer-events-none'
                    }`}>
                    <button className="bg-white text-gray-900 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors shadow-xl">
                        Quick View
                    </button>
                </div>
            </div>
        </Link>
    );
}

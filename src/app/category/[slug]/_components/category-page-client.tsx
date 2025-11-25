"use client";

import { useState } from "react";
import Link from "next/link";
import { ProductCard } from "@/components/product/product-card";
import { JsonLd } from "@/components/seo/json-ld";
import { generateBreadcrumbJsonLd, generateItemListJsonLd } from "@/lib/seo/json-ld";
import type { Product } from "@/types/product";

interface CategoryPageClientProps {
    category: any;
    products: Product[];
    baseUrl: string;
}

export function CategoryPageClient({ category, products: initialProducts, baseUrl }: CategoryPageClientProps) {
    const [sortBy, setSortBy] = useState("featured");
    const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

    // Sort products
    let products = [...initialProducts];
    switch (sortBy) {
        case "price-low":
            products.sort((a, b) => a.price - b.price);
            break;
        case "price-high":
            products.sort((a, b) => b.price - a.price);
            break;
        case "rating":
            products.sort((a, b) => b.rating - a.rating);
            break;
        case "discount":
            products.sort((a, b) => b.discount - a.discount);
            break;
    }

    const breadcrumbJsonLd = generateBreadcrumbJsonLd([
        { name: 'Home', url: '/' },
        { name: category.name, url: `/category/${category.slug}` },
    ], baseUrl);

    const itemListJsonLd = {
        "@context": "https://schema.org",
        "@type": "ItemList",
        "itemListElement": products.map((p: Product, index: number) => ({
            "@type": "ListItem",
            "position": index + 1,
            "item": {
                "@type": "Product",
                "name": p.name,
                "url": `${baseUrl}/product/${p.slug}`,
                "image": p.image,
                "offers": {
                    "@type": "Offer",
                    "price": p.price,
                    "priceCurrency": "INR"
                }
            }
        }))
    };

    return (
        <>
            <JsonLd data={breadcrumbJsonLd} />
            <JsonLd data={itemListJsonLd} />

            <div className="min-h-screen bg-gray-50">
                {/* Header */}
                <div className="bg-white border-b border-gray-200">
                    <div className="container py-8">
                        {/* Breadcrumb */}
                        <nav className="text-sm mb-4">
                            <Link href="/" className="text-gray-600 hover:text-blue-600">Home</Link>
                            <span className="mx-2 text-gray-400">/</span>
                            <span className="text-gray-900 font-semibold">{category.name}</span>
                        </nav>

                        {/* Category Header */}
                        <div className="flex items-center gap-4 mb-6">
                            <div className="w-20 h-20 bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl flex items-center justify-center text-5xl">
                                {category.icon}
                            </div>
                            <div>
                                <h1 className="text-4xl font-bold text-gray-900 mb-2">{category.name}</h1>
                                <p className="text-gray-600 text-lg">{products.length} products available</p>
                            </div>
                        </div>

                        {/* Filters & Sort Bar */}
                        <div className="flex flex-wrap items-center justify-between gap-4">
                            <div className="flex items-center gap-3">
                                {/* View Mode Toggle */}
                                <div className="flex bg-gray-100 rounded-lg p-1">
                                    <button
                                        onClick={() => setViewMode("grid")}
                                        className={`px-4 py-2 rounded-md transition-colors ${viewMode === "grid"
                                            ? "bg-white text-gray-900 shadow-sm"
                                            : "text-gray-600 hover:text-gray-900"
                                            }`}
                                    >
                                        <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                                        </svg>
                                    </button>
                                    <button
                                        onClick={() => setViewMode("list")}
                                        className={`px-4 py-2 rounded-md transition-colors ${viewMode === "list"
                                            ? "bg-white text-gray-900 shadow-sm"
                                            : "text-gray-600 hover:text-gray-900"
                                            }`}
                                    >
                                        <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                        </svg>
                                    </button>
                                </div>

                                <span className="text-gray-600 text-sm">
                                    Showing <span className="font-semibold text-gray-900">{products.length}</span> products
                                </span>
                            </div>

                            {/* Sort Dropdown */}
                            <div className="flex items-center gap-2">
                                <label className="text-sm text-gray-600 font-medium">Sort by:</label>
                                <select
                                    value={sortBy}
                                    onChange={(e) => setSortBy(e.target.value)}
                                    className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white text-gray-900"
                                >
                                    <option value="featured">Featured</option>
                                    <option value="price-low">Price: Low to High</option>
                                    <option value="price-high">Price: High to Low</option>
                                    <option value="rating">Highest Rated</option>
                                    <option value="discount">Best Discount</option>
                                </select>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Products Grid */}
                <div className="container py-8">
                    <div className={
                        viewMode === "grid"
                            ? "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4"
                            : "space-y-4"
                    }>
                        {products.map((product: Product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>

                    {products.length === 0 && (
                        <div className="text-center py-16">
                            <div className="w-32 h-32 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                                <span className="text-6xl">📦</span>
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-2">No products found</h3>
                            <p className="text-gray-600 mb-6">Try adjusting your filters</p>
                            <Link href="/">
                                <button className="btn btn-primary">
                                    Browse All Products
                                </button>
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductCard } from "@/components/product/product-card";
import { JsonLd } from "@/components/seo/json-ld";
import {
    getProductBySlug,
    getAllProductSlugs,
    getProductsByCategory
} from "@/lib/api/products";
import { formatCurrency } from "@/lib/utils/cn";
import { generateProductJsonLd, generateBreadcrumbJsonLd } from "@/lib/seo/json-ld";
import { AddToCartButton } from "./_components/add-to-cart-button";

interface ProductPageProps {
    params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
    const slugs = getAllProductSlugs();
    return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
    const { slug } = await params;
    const product = getProductBySlug(slug);

    if (!product) {
        return {
            title: "Product Not Found",
        };
    }

    return {
        title: `${product.name} - AtoZ Mart`,
        description: product.description || `Buy ${product.name} online at best price`,
        keywords: [product.name, product.category, "online grocery", "Tamil Nadu"],
    };
}

export default async function ProductPage({ params }: ProductPageProps) {
    const { slug } = await params;
    const product = getProductBySlug(slug);

    if (!product) {
        notFound();
    }

    const relatedProducts = getProductsByCategory(product.categorySlug).filter(
        (p) => p.id !== product.id
    ).slice(0, 6);

    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://atozmart.com';

    const productJsonLd = generateProductJsonLd(product, baseUrl);
    const breadcrumbJsonLd = generateBreadcrumbJsonLd([
        { name: 'Home', url: '/' },
        { name: product.category, url: `/category/${product.categorySlug}` },
        { name: product.name, url: `/product/${product.slug}` },
    ], baseUrl);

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

    return (
        <>
            <JsonLd data={productJsonLd} />
            <JsonLd data={breadcrumbJsonLd} />

            <div className="min-h-screen bg-gray-50">
                {/* Breadcrumb */}
                <div className="bg-white border-b border-gray-200">
                    <div className="container py-4">
                        <nav className="text-sm">
                            <Link href="/" className="text-gray-600 hover:text-blue-600">Home</Link>
                            <span className="mx-2 text-gray-400">/</span>
                            <Link href={`/category/${product.categorySlug}`} className="text-gray-600 hover:text-blue-600">
                                {product.category}
                            </Link>
                            <span className="mx-2 text-gray-400">/</span>
                            <span className="text-gray-900 font-semibold">{product.name}</span>
                        </nav>
                    </div>
                </div>

                {/* Product Details */}
                <div className="container py-8">
                    <div className="grid lg:grid-cols-2 gap-12 mb-12">
                        {/* Product Image */}
                        <div className="bg-white rounded-2xl p-12 border border-gray-200 sticky top-24 self-start">
                            <div className="relative aspect-square bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl flex items-center justify-center">
                                <span className="text-9xl">{categoryEmojis[product.category] || "📦"}</span>
                                {hasDiscount && (
                                    <div className="absolute top-4 left-4 bg-gradient-to-r from-red-500 to-red-600 text-white px-4 py-2 rounded-lg font-bold shadow-lg">
                                        {product.discount}% OFF
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Product Info */}
                        <div className="space-y-6">
                            <div>
                                <h1 className="text-4xl font-bold text-gray-900 mb-3 leading-tight">
                                    {product.name}
                                </h1>
                                <p className="text-gray-600 text-lg">{product.description}</p>
                            </div>

                            {/* Rating & Reviews */}
                            <div className="flex items-center gap-4">
                                <div className="flex items-center gap-2 bg-green-600 text-white px-3 py-1.5 rounded-lg font-semibold">
                                    <span>{product.rating}</span>
                                    <svg width="16" height="16" viewBox="0 0 20 20" fill="currentColor">
                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                    </svg>
                                </div>
                                <span className="text-gray-600">
                                    {product.reviews.toLocaleString()} reviews
                                </span>
                            </div>

                            {/* Price */}
                            <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                                <div className="flex items-baseline gap-4 mb-2">
                                    <span className="text-4xl font-bold text-gray-900">
                                        {formatCurrency(product.price)}
                                    </span>
                                    {hasDiscount && (
                                        <>
                                            <span className="text-2xl text-gray-500 line-through">
                                                {formatCurrency(product.originalPrice)}
                                            </span>
                                            <span className="text-xl font-bold text-green-600">
                                                {product.discount}% off
                                            </span>
                                        </>
                                    )}
                                </div>
                                <p className="text-gray-600">Inclusive of all taxes</p>
                                {hasDiscount && (
                                    <p className="text-green-600 font-semibold mt-2">
                                        You save {formatCurrency(product.originalPrice - product.price)}!
                                    </p>
                                )}
                            </div>

                            {/* Stock Status */}
                            <div className="flex items-center gap-3">
                                {product.inStock ? (
                                    <>
                                        <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                                        <span className="text-green-600 font-semibold text-lg">In Stock</span>
                                    </>
                                ) : (
                                    <>
                                        <div className="w-3 h-3 bg-red-500 rounded-full" />
                                        <span className="text-red-600 font-semibold text-lg">Out of Stock</span>
                                    </>
                                )}
                            </div>

                            {/* Add to Cart */}
                            <AddToCartButton product={product} />

                            {/* Product Details */}
                            <div className="bg-white rounded-xl p-6 border border-gray-200 space-y-4">
                                <h3 className="font-bold text-lg text-gray-900">Product Details</h3>

                                {product.features && product.features.length > 0 && (
                                    <div>
                                        <h4 className="font-semibold text-gray-900 mb-2">Features</h4>
                                        <ul className="space-y-2">
                                            {product.features.map((feature, index) => (
                                                <li key={index} className="flex items-start gap-2 text-gray-700">
                                                    <svg className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                                                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                                    </svg>
                                                    <span>{feature}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                )}

                                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-200">
                                    <div>
                                        <p className="text-sm text-gray-600 mb-1">Unit</p>
                                        <p className="font-semibold text-gray-900">{product.unit}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-600 mb-1">SKU</p>
                                        <p className="font-semibold text-gray-900">{product.sku}</p>
                                    </div>
                                </div>
                            </div>

                            {/* Vendor Info */}
                            <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-6 border border-blue-200">
                                <h3 className="font-bold text-lg text-gray-900 mb-4">Sold By</h3>
                                <Link href={`/vendor/${product.vendor.slug}`} className="flex items-center gap-4 hover:opacity-80 transition-opacity">
                                    <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center text-3xl shadow-md">
                                        🏪
                                    </div>
                                    <div className="flex-1">
                                        <h4 className="font-bold text-gray-900 text-lg">{product.vendor.name}</h4>
                                        <p className="text-gray-600">{product.vendor.location}</p>
                                        <div className="flex items-center gap-2 mt-1">
                                            <div className="flex items-center gap-1 bg-green-600 text-white px-2 py-0.5 rounded text-sm font-semibold">
                                                <span>{product.vendor.rating}</span>
                                                <span>★</span>
                                            </div>
                                        </div>
                                    </div>
                                    <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                    </svg>
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Related Products */}
                    {relatedProducts.length > 0 && (
                        <div>
                            <h2 className="text-3xl font-bold text-gray-900 mb-6">Related Products</h2>
                            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                                {relatedProducts.map((relatedProduct) => (
                                    <ProductCard key={relatedProduct.id} product={relatedProduct} />
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}

/**
 * Data Access Layer
 * Functions to fetch and filter products, categories, and vendors
 */

import productsData from "@/data/products.json";
import categoriesData from "@/data/categories.json";
import vendorsData from "@/data/vendors.json";
import type { Product, Category, Vendor } from "@/types/product";

// Type assertions
const products = productsData as Product[];
const categories = categoriesData as Category[];
const vendors = vendorsData as Vendor[];

/**
 * Get all products
 */
export function getAllProducts(): Product[] {
    return products;
}

/**
 * Get product by ID
 */
export function getProductById(id: number): Product | undefined {
    return products.find((p) => p.id === id);
}

/**
 * Get product by slug
 */
export function getProductBySlug(slug: string): Product | undefined {
    return products.find((p) => p.slug === slug);
}

/**
 * Get products by category slug
 */
export function getProductsByCategory(categorySlug: string): Product[] {
    return products.filter((p) => p.categorySlug === categorySlug);
}

/**
 * Get products by vendor slug
 */
export function getProductsByVendor(vendorSlug: string): Product[] {
    return products.filter((p) => p.vendor.slug === vendorSlug);
}

/**
 * Get featured products (top rated)
 */
export function getFeaturedProducts(limit: number = 12): Product[] {
    return [...products]
        .sort((a, b) => b.rating - a.rating)
        .slice(0, limit);
}

/**
 * Get products on sale (highest discount first)
 */
export function getProductsOnSale(limit: number = 12): Product[] {
    return [...products]
        .sort((a, b) => b.discount - a.discount)
        .slice(0, limit);
}

/**
 * Get most purchased products (by reviews count)
 */
export function getMostPurchasedProducts(limit: number = 12): Product[] {
    return [...products]
        .sort((a, b) => b.reviews - a.reviews)
        .slice(0, limit);
}

/**
 * Search products by name or description
 */
export function searchProducts(query: string): Product[] {
    const lowerQuery = query.toLowerCase();
    return products.filter(
        (p) =>
            p.name.toLowerCase().includes(lowerQuery) ||
            p.description?.toLowerCase().includes(lowerQuery) ||
            p.category.toLowerCase().includes(lowerQuery)
    );
}

/**
 * Filter products
 */
export interface ProductFilters {
    categorySlug?: string;
    vendorSlug?: string;
    minPrice?: number;
    maxPrice?: number;
    minRating?: number;
    inStock?: boolean;
}

export function filterProducts(filters: ProductFilters): Product[] {
    return products.filter((product) => {
        if (filters.categorySlug && product.categorySlug !== filters.categorySlug) {
            return false;
        }
        if (filters.vendorSlug && product.vendor.slug !== filters.vendorSlug) {
            return false;
        }
        if (filters.minPrice && product.price < filters.minPrice) {
            return false;
        }
        if (filters.maxPrice && product.price > filters.maxPrice) {
            return false;
        }
        if (filters.minRating && product.rating < filters.minRating) {
            return false;
        }
        if (filters.inStock !== undefined && product.inStock !== filters.inStock) {
            return false;
        }
        return true;
    });
}

/**
 * Sort products
 */
export type SortOption =
    | "price-asc"
    | "price-desc"
    | "rating-desc"
    | "discount-desc"
    | "name-asc";

export function sortProducts(
    products: Product[],
    sortBy: SortOption
): Product[] {
    const sorted = [...products];

    switch (sortBy) {
        case "price-asc":
            return sorted.sort((a, b) => a.price - b.price);
        case "price-desc":
            return sorted.sort((a, b) => b.price - a.price);
        case "rating-desc":
            return sorted.sort((a, b) => b.rating - a.rating);
        case "discount-desc":
            return sorted.sort((a, b) => b.discount - a.discount);
        case "name-asc":
            return sorted.sort((a, b) => a.name.localeCompare(b.name));
        default:
            return sorted;
    }
}

/**
 * Get all categories
 */
export function getAllCategories(): Category[] {
    return categories;
}

/**
 * Get category by slug
 */
export function getCategoryBySlug(slug: string): Category | undefined {
    return categories.find((c) => c.slug === slug);
}

/**
 * Get all vendors
 */
export function getAllVendors(): Vendor[] {
    return vendors;
}

/**
 * Get vendor by slug
 */
export function getVendorBySlug(slug: string): Vendor | undefined {
    return vendors.find((v) => v.slug === slug);
}

/**
 * Get top rated vendors
 */
export function getTopVendors(limit: number = 10): Vendor[] {
    return [...vendors].sort((a, b) => b.rating - a.rating).slice(0, limit);
}

/**
 * Get product slugs for static generation
 */
export function getAllProductSlugs(): string[] {
    return products.map((p) => p.slug);
}

/**
 * Get category slugs for static generation
 */
export function getAllCategorySlugs(): string[] {
    return categories.map((c) => c.slug);
}

/**
 * Get vendor slugs for static generation
 */
export function getAllVendorSlugs(): string[] {
    return vendors.map((v) => v.slug);
}

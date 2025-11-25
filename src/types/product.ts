export interface Vendor {
    id: number;
    name: string;
    slug: string;
    rating: number;
    location: string;
    description: string;
    image?: string;
}

export interface Product {
    id: number;
    name: string;
    slug: string;
    category: string;
    categorySlug: string;
    price: number;
    originalPrice: number;
    discount: number;
    rating: number;
    reviews: number;
    vendor: Vendor;
    image: string;
    images?: string[];
    inStock: boolean;
    unit: string;
    description?: string;
    features?: string[];
    sku?: string;
    updatedAt?: string;
}

export interface Category {
    id: number;
    name: string;
    slug: string;
    icon: string;
    productCount: number;
    description?: string;
}

export interface CartItem extends Product {
    quantity: number;
}

export interface WishlistItem extends Product { }

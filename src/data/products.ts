/**
 * Data Migration Script
 * Converts products.js to JSON format with TypeScript interfaces and SEO slugs
 */

import { slugify } from "../lib/utils/cn";
import type { Product, Category, Vendor } from "../types/product";

// Vendors
export const vendors: Vendor[] = [
    {
        id: 1,
        name: "Fresh Farms TN",
        slug: "fresh-farms-tn",
        rating: 4.5,
        location: "Chennai",
        description: "Premium fresh produce from Tamil Nadu farms",
    },
    {
        id: 2,
        name: "Tamil Grocers",
        slug: "tamil-grocers",
        rating: 4.3,
        location: "Madurai",
        description: "Authentic Tamil grocery and staples",
    },
    {
        id: 3,
        name: "Madurai Mart",
        slug: "madurai-mart",
        rating: 4.6,
        location: "Madurai",
        description: "Quality oils and masalas from Madurai",
    },
    {
        id: 4,
        name: "Salem Superstore",
        slug: "salem-superstore",
        rating: 4.4,
        location: "Salem",
        description: "Fresh dairy and bakery products",
    },
    {
        id: 5,
        name: "Trichy Traders",
        slug: "trichy-traders",
        rating: 4.7,
        location: "Trichy",
        description: "Health and wellness products specialist",
    },
    {
        id: 6,
        name: "Chennai Organics",
        slug: "chennai-organics",
        rating: 4.8,
        location: "Chennai",
        description: "Organic and premium products",
    },
    {
        id: 7,
        name: "Coimbatore Stores",
        slug: "coimbatore-stores",
        rating: 4.2,
        location: "Coimbatore",
        description: "Household essentials and cleaning products",
    },
    {
        id: 8,
        name: "Thanjavur Traders",
        slug: "thanjavur-traders",
        rating: 4.5,
        location: "Thanjavur",
        description: "Personal care and baby products",
    },
    {
        id: 9,
        name: "Vellore Vendors",
        slug: "vellore-vendors",
        rating: 4.3,
        location: "Vellore",
        description: "Meat and frozen foods",
    },
    {
        id: 10,
        name: "Kanyakumari Kirana",
        slug: "kanyakumari-kirana",
        rating: 4.6,
        location: "Kanyakumari",
        description: "Traditional snacks and beverages",
    },
];

// Categories
export const categories: Category[] = [
    {
        id: 1,
        name: "Vegetables & Fruits",
        slug: "vegetables-fruits",
        icon: "🥬",
        productCount: 30,
        description: "Fresh vegetables and fruits delivered daily",
    },
    {
        id: 2,
        name: "Grocery & Staples",
        slug: "grocery-staples",
        icon: "🌾",
        productCount: 35,
        description: "Essential groceries and daily staples",
    },
    {
        id: 3,
        name: "Oils & Masalas",
        slug: "oils-masalas",
        icon: "🌶️",
        productCount: 20,
        description: "Premium cooking oils and authentic masalas",
    },
    {
        id: 4,
        name: "Dairy & Bakery",
        slug: "dairy-bakery",
        icon: "🥛",
        productCount: 20,
        description: "Fresh dairy products and bakery items",
    },
    {
        id: 5,
        name: "Snacks & Biscuits",
        slug: "snacks-biscuits",
        icon: "🍪",
        productCount: 20,
        description: "Tasty snacks and biscuits for every occasion",
    },
    {
        id: 6,
        name: "Beverages",
        slug: "beverages",
        icon: "🥤",
        productCount: 15,
        description: "Refreshing beverages and health drinks",
    },
    {
        id: 7,
        name: "Household Items",
        slug: "household-items",
        icon: "🧹",
        productCount: 15,
        description: "Cleaning and household essentials",
    },
    {
        id: 8,
        name: "Personal Care",
        slug: "personal-care",
        icon: "🧴",
        productCount: 15,
        description: "Personal care and hygiene products",
    },
    {
        id: 9,
        name: "Baby Products",
        slug: "baby-products",
        icon: "👶",
        productCount: 10,
        description: "Safe and gentle baby care products",
    },
    {
        id: 10,
        name: "Meat & Frozen",
        slug: "meat-frozen",
        icon: "🍗",
        productCount: 10,
        description: "Fresh meat and frozen food items",
    },
    {
        id: 11,
        name: "Health & Wellness",
        slug: "health-wellness",
        icon: "💊",
        productCount: 10,
        description: "Health supplements and wellness products",
    },
];

// Helper function to get vendor by ID
const getVendor = (id: number): Vendor => {
    return vendors.find((v) => v.id === id) || vendors[0];
};

// Helper function to get category slug
const getCategorySlug = (categoryName: string): string => {
    const category = categories.find((c) => c.name === categoryName);
    return category ? category.slug : slugify(categoryName);
};

// Products with full TypeScript typing and SEO-friendly slugs
export const products: Product[] = [
    // ... (I'll create a script to auto-generate this from the original data)
];

// Export for JSON generation
export const exportData = () => {
    return {
        vendors,
        categories,
        products,
        metadata: {
            totalProducts: products.length,
            totalCategories: categories.length,
            totalVendors: vendors.length,
            lastUpdated: new Date().toISOString(),
        },
    };
};

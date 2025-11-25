import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductCard } from "@/components/product/product-card";
import { JsonLd } from "@/components/seo/json-ld";
import {
    getCategoryBySlug,
    getAllCategorySlugs,
    getProductsByCategory
} from "@/lib/api/products";
import { generateBreadcrumbJsonLd, generateItemListJsonLd } from "@/lib/seo/json-ld";
import { CategoryPageClient } from "./_components/category-page-client";

interface CategoryPageProps {
    params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
    const slugs = getAllCategorySlugs();
    return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
    const { slug } = await params;
    const category = getCategoryBySlug(slug);

    if (!category) {
        return {
            title: "Category Not Found",
        };
    }

    return {
        title: `${category.name} - AtoZ Mart`,
        description: category.description || `Shop ${category.name} online`,
        keywords: [category.name, "online grocery", "Tamil Nadu"],
    };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
    const { slug } = await params;
    const category = getCategoryBySlug(slug);

    if (!category) {
        notFound();
    }

    const products = getProductsByCategory(slug);
    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://atozmart.com';

    return <CategoryPageClient category={category} products={products} baseUrl={baseUrl} />;
}

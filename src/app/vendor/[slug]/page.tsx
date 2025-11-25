import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductCard } from "@/components/product/product-card";
import {
    getVendorBySlug,
    getAllVendorSlugs,
    getProductsByVendor
} from "@/lib/api/products";

interface VendorPageProps {
    params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
    const slugs = getAllVendorSlugs();
    return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: VendorPageProps): Promise<Metadata> {
    const { slug } = await params;
    const vendor = getVendorBySlug(slug);

    if (!vendor) {
        return {
            title: "Vendor Not Found",
        };
    }

    return {
        title: `${vendor.name} - AtoZ Mart`,
        description: vendor.description || `Shop from ${vendor.name}`,
        keywords: [vendor.name, vendor.location, "vendor", "Tamil Nadu"],
    };
}

export default async function VendorPage({ params }: VendorPageProps) {
    const { slug } = await params;
    const vendor = getVendorBySlug(slug);

    if (!vendor) {
        notFound();
    }

    const products = getProductsByVendor(slug);

    return (
        <div className="container mx-auto px-4 py-8">
            {/* Breadcrumb */}
            <nav className="text-sm mb-6">
                <Link href="/" className="text-neutral-lightGray hover:text-primary">Home</Link>
                {" / "}
                <Link href="/vendors" className="text-neutral-lightGray hover:text-primary">Vendors</Link>
                {" / "}
                <span>{vendor.name}</span>
            </nav>

            {/* Vendor Header */}
            <div className="bg-gradient-to-r from-primary to-accent text-white rounded-lg p-8 mb-8">
                <h1 className="text-3xl font-heading font-bold mb-2">{vendor.name}</h1>
                <div className="flex items-center gap-4 mb-4">
                    <span className="text-lg">⭐ {vendor.rating}</span>
                    <span>📍 {vendor.location}</span>
                </div>
                {vendor.description && (
                    <p className="max-w-2xl">{vendor.description}</p>
                )}
            </div>

            {/* Products */}
            <h2 className="text-2xl font-heading font-bold mb-6">Products from {vendor.name}</h2>
            {products.length > 0 ? (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
                    {products.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-12">
                    <p className="text-neutral-lightGray">No products available from this vendor.</p>
                </div>
            )}
        </div>
    );
}

import type { Metadata } from "next";
import Link from "next/link";
import { getAllVendors } from "@/lib/api/products";

export const metadata: Metadata = {
    title: "Our Vendors - AtoZ Mart",
    description: "Explore our trusted vendors across Tamil Nadu",
};

export default function VendorsPage() {
    const vendors = getAllVendors();

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-heading font-bold mb-8">Our Trusted Vendors</h1>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {vendors.map((vendor) => (
                    <Link
                        key={vendor.id}
                        href={`/vendor/${vendor.slug}`}
                        className="card p-6 hover:shadow-lg transition-shadow"
                    >
                        <h2 className="text-xl font-heading font-bold mb-2">{vendor.name}</h2>
                        <div className="flex items-center gap-4 mb-3 text-sm text-neutral-lightGray">
                            <span>⭐ {vendor.rating}</span>
                            <span>📍 {vendor.location}</span>
                        </div>
                        {vendor.description && (
                            <p className="text-sm text-neutral-lightGray">{vendor.description}</p>
                        )}
                    </Link>
                ))}
            </div>
        </div>
    );
}

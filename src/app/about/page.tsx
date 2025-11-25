import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
    title: "About Us - AtoZ Mart",
    description: "Learn about AtoZ Mart - Your trusted online grocery store in Tamil Nadu",
};

export default function AboutPage() {
    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-4xl font-heading font-bold mb-8">About AtoZ Mart</h1>

            <div className="max-w-3xl space-y-6">
                <section>
                    <h2 className="text-2xl font-heading font-bold mb-4">Our Story</h2>
                    <p className="text-neutral-lightGray">
                        AtoZ Mart is Tamil Nadu's premier online grocery platform, connecting customers with fresh produce,
                        daily essentials, and quality products from trusted local vendors. We're committed to making grocery
                        shopping convenient, affordable, and reliable.
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-heading font-bold mb-4">What We Offer</h2>
                    <ul className="list-disc list-inside space-y-2 text-neutral-lightGray">
                        <li>200+ products across 11 categories</li>
                        <li>Fresh vegetables and fruits delivered daily</li>
                        <li>Authentic groceries and staples</li>
                        <li>Premium oils, masalas, and spices</li>
                        <li>Dairy, bakery, and frozen items</li>
                        <li>Household and personal care products</li>
                    </ul>
                </section>

                <section>
                    <h2 className="text-2xl font-heading font-bold mb-4">Our Promise</h2>
                    <div className="grid md:grid-cols-3 gap-4">
                        <div className="card p-6">
                            <span className="text-4xl mb-2 block">🚚</span>
                            <h3 className="font-semibold mb-2">Fast Delivery</h3>
                            <p className="text-sm text-neutral-lightGray">Same-day delivery across Tamil Nadu</p>
                        </div>
                        <div className="card p-6">
                            <span className="text-4xl mb-2 block">✨</span>
                            <h3 className="font-semibold mb-2">Fresh Quality</h3>
                            <p className="text-sm text-neutral-lightGray">Handpicked fresh products</p>
                        </div>
                        <div className="card p-6">
                            <span className="text-4xl mb-2 block">💰</span>
                            <h3 className="font-semibold mb-2">Best Prices</h3>
                            <p className="text-sm text-neutral-lightGray">Competitive pricing guaranteed</p>
                        </div>
                    </div>
                </section>

                <section>
                    <h2 className="text-2xl font-heading font-bold mb-4">Our Vendors</h2>
                    <p className="text-neutral-lightGray mb-4">
                        We partner with 10+ verified vendors across Tamil Nadu, ensuring quality and authenticity
                        in every product. From Chennai to Kanyakumari, our vendors are committed to delivering
                        the best to your doorstep.
                    </p>
                    <Link href="/vendors">
                        <Button variant="primary">Meet Our Vendors</Button>
                    </Link>
                </section>
            </div>
        </div>
    );
}

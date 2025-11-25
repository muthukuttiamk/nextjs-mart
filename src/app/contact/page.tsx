import type { Metadata } from "next";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
    title: "Contact Us - AtoZ Mart",
    description: "Get in touch with AtoZ Mart customer support",
};

export default function ContactPage() {
    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-4xl font-heading font-bold mb-8">Contact Us</h1>

            <div className="grid md:grid-cols-2 gap-8">
                {/* Contact Info */}
                <div>
                    <h2 className="text-2xl font-heading font-bold mb-6">Get in Touch</h2>

                    <div className="space-y-4">
                        <div className="flex items-start gap-4">
                            <span className="text-2xl">📞</span>
                            <div>
                                <h3 className="font-semibold">Phone</h3>
                                <p className="text-neutral-lightGray">+91 98765 43210</p>
                                <p className="text-sm text-neutral-lightGray">Mon-Sat: 9 AM - 8 PM</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <span className="text-2xl">📧</span>
                            <div>
                                <h3 className="font-semibold">Email</h3>
                                <p className="text-neutral-lightGray">support@atozmart.com</p>
                                <p className="text-sm text-neutral-lightGray">We'll respond within 24 hours</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <span className="text-2xl">📍</span>
                            <div>
                                <h3 className="font-semibold">Address</h3>
                                <p className="text-neutral-lightGray">
                                    123 Main Street<br />
                                    Chennai, Tamil Nadu 600001<br />
                                    India
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <span className="text-2xl">💬</span>
                            <div>
                                <h3 className="font-semibold">WhatsApp</h3>
                                <p className="text-neutral-lightGray">+91 98765 43210</p>
                                <Button variant="accent" size="sm" className="mt-2">
                                    Chat on WhatsApp
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Contact Form */}
                <div className="card p-6">
                    <h2 className="text-2xl font-heading font-bold mb-6">Send us a Message</h2>

                    <form className="space-y-4">
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium mb-2">
                                Name
                            </label>
                            <input
                                type="text"
                                id="name"
                                className="w-full px-4 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                                placeholder="Your name"
                            />
                        </div>

                        <div>
                            <label htmlFor="email" className="block text-sm font-medium mb-2">
                                Email
                            </label>
                            <input
                                type="email"
                                id="email"
                                className="w-full px-4 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                                placeholder="your@email.com"
                            />
                        </div>

                        <div>
                            <label htmlFor="subject" className="block text-sm font-medium mb-2">
                                Subject
                            </label>
                            <input
                                type="text"
                                id="subject"
                                className="w-full px-4 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                                placeholder="How can we help?"
                            />
                        </div>

                        <div>
                            <label htmlFor="message" className="block text-sm font-medium mb-2">
                                Message
                            </label>
                            <textarea
                                id="message"
                                rows={5}
                                className="w-full px-4 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                                placeholder="Your message..."
                            />
                        </div>

                        <Button variant="primary" size="lg" className="w-full">
                            Send Message
                        </Button>
                    </form>
                </div>
            </div>
        </div>
    );
}

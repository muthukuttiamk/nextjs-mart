import type { Product, Category, Vendor } from "@/types/product";

/**
 * Generate Product JSON-LD structured data
 * https://schema.org/Product
 */
export function generateProductJsonLd(product: Product, baseUrl: string) {
    return {
        "@context": "https://schema.org",
        "@type": "Product",
        name: product.name,
        description: product.description || `Buy ${product.name} online at best price`,
        image: product.image,
        sku: product.sku,
        brand: {
            "@type": "Brand",
            name: product.vendor.name,
        },
        offers: {
            "@type": "Offer",
            url: `${baseUrl}/product/${product.slug}`,
            priceCurrency: "INR",
            price: product.price,
            priceValidUntil: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            availability: product.inStock
                ? "https://schema.org/InStock"
                : "https://schema.org/OutOfStock",
            seller: {
                "@type": "Organization",
                name: product.vendor.name,
            },
        },
        aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: product.rating,
            reviewCount: product.reviews,
            bestRating: 5,
            worstRating: 1,
        },
    };
}

/**
 * Generate BreadcrumbList JSON-LD
 * https://schema.org/BreadcrumbList
 */
export function generateBreadcrumbJsonLd(
    items: Array<{ name: string; url: string }>,
    baseUrl: string
) {
    return {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: items.map((item, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: item.name,
            item: `${baseUrl}${item.url}`,
        })),
    };
}

/**
 * Generate Organization JSON-LD
 * https://schema.org/Organization
 */
export function generateOrganizationJsonLd(baseUrl: string) {
    return {
        "@context": "https://schema.org",
        "@type": "Organization",
        name: "AtoZ Mart",
        url: baseUrl,
        logo: `${baseUrl}/logo.png`,
        description: "Fresh groceries and daily essentials delivered across Tamil Nadu",
        address: {
            "@type": "PostalAddress",
            streetAddress: "123 Main Street",
            addressLocality: "Chennai",
            addressRegion: "Tamil Nadu",
            postalCode: "600001",
            addressCountry: "IN",
        },
        contactPoint: {
            "@type": "ContactPoint",
            telephone: "+91-98765-43210",
            contactType: "Customer Service",
            areaServed: "IN",
            availableLanguage: ["English", "Tamil"],
        },
        sameAs: [
            "https://facebook.com/atozmart",
            "https://twitter.com/atozmart",
            "https://instagram.com/atozmart",
        ],
    };
}

/**
 * Generate WebSite JSON-LD with SearchAction
 * https://schema.org/WebSite
 */
export function generateWebsiteJsonLd(baseUrl: string) {
    return {
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: "AtoZ Mart",
        url: baseUrl,
        potentialAction: {
            "@type": "SearchAction",
            target: {
                "@type": "EntryPoint",
                urlTemplate: `${baseUrl}/search?q={search_term_string}`,
            },
            "query-input": "required name=search_term_string",
        },
    };
}

/**
 * Generate ItemList JSON-LD for category pages
 * https://schema.org/ItemList
 */
export function generateItemListJsonLd(
    products: Product[],
    category: Category,
    baseUrl: string
) {
    return {
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: category.name,
        description: category.description,
        numberOfItems: products.length,
        itemListElement: products.map((product, index) => ({
            "@type": "ListItem",
            position: index + 1,
            url: `${baseUrl}/product/${product.slug}`,
            name: product.name,
        })),
    };
}

/**
 * Generate LocalBusiness JSON-LD for vendor pages
 * https://schema.org/LocalBusiness
 */
export function generateLocalBusinessJsonLd(vendor: Vendor, baseUrl: string) {
    return {
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        name: vendor.name,
        description: vendor.description,
        url: `${baseUrl}/vendor/${vendor.slug}`,
        address: {
            "@type": "PostalAddress",
            addressLocality: vendor.location,
            addressRegion: "Tamil Nadu",
            addressCountry: "IN",
        },
        aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: vendor.rating,
            bestRating: 5,
            worstRating: 1,
        },
    };
}

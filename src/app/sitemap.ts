import { MetadataRoute } from 'next'
import { getAllProductSlugs, getAllCategorySlugs, getAllVendorSlugs } from '@/lib/api/products'

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://atozmart.com'

    // Static pages
    const staticPages = [
        {
            url: baseUrl,
            lastModified: new Date(),
            changeFrequency: 'daily' as const,
            priority: 1,
        },
        {
            url: `${baseUrl}/about`,
            lastModified: new Date(),
            changeFrequency: 'monthly' as const,
            priority: 0.8,
        },
        {
            url: `${baseUrl}/contact`,
            lastModified: new Date(),
            changeFrequency: 'monthly' as const,
            priority: 0.8,
        },
        {
            url: `${baseUrl}/offers`,
            lastModified: new Date(),
            changeFrequency: 'daily' as const,
            priority: 0.9,
        },
        {
            url: `${baseUrl}/vendors`,
            lastModified: new Date(),
            changeFrequency: 'weekly' as const,
            priority: 0.7,
        },
    ]

    // Product pages
    const productSlugs = getAllProductSlugs()
    const productPages = productSlugs.map((slug) => ({
        url: `${baseUrl}/product/${slug}`,
        lastModified: new Date(),
        changeFrequency: 'weekly' as const,
        priority: 0.8,
    }))

    // Category pages
    const categorySlugs = getAllCategorySlugs()
    const categoryPages = categorySlugs.map((slug) => ({
        url: `${baseUrl}/category/${slug}`,
        lastModified: new Date(),
        changeFrequency: 'daily' as const,
        priority: 0.9,
    }))

    // Vendor pages
    const vendorSlugs = getAllVendorSlugs()
    const vendorPages = vendorSlugs.map((slug) => ({
        url: `${baseUrl}/vendor/${slug}`,
        lastModified: new Date(),
        changeFrequency: 'weekly' as const,
        priority: 0.7,
    }))

    return [...staticPages, ...categoryPages, ...productPages, ...vendorPages]
}

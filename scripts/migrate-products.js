#!/usr/bin/env node

/**
 * Migration Script: Convert products.js to TypeScript format
 * Run with: node scripts/migrate-products.js
 */

const fs = require('fs');
const path = require('path');

// Slugify function
function slugify(text) {
    return text
        .toString()
        .toLowerCase()
        .trim()
        .replace(/\s+/g, '-')
        .replace(/[^\w\-]+/g, '')
        .replace(/\-\-+/g, '-')
        .replace(/^-+/, '')
        .replace(/-+$/, '');
}

// Load the products data
const { products, categories, vendors } = require('./products-source.js');

// Transform products to include slugs and proper structure
const transformedProducts = products.map(product => ({
    ...product,
    slug: slugify(product.name),
    categorySlug: slugify(product.category),
    description: `Buy ${product.name} online at best price. Fresh and high quality ${product.category.toLowerCase()} delivered to your doorstep.`,
    features: [
        `${product.unit} pack`,
        `${product.discount}% discount`,
        `${product.rating} star rating`,
        product.inStock ? 'In Stock' : 'Out of Stock'
    ],
    sku: `AZM${String(product.id).padStart(4, '0')}`,
    updatedAt: new Date().toISOString(),
    vendor: {
        ...product.vendor,
        slug: slugify(product.vendor.name),
        description: `Trusted vendor from ${product.vendor.location}`
    }
}));

// Transform vendors
const transformedVendors = vendors.map(vendor => ({
    ...vendor,
    slug: slugify(vendor.name),
    description: `Trusted vendor from ${vendor.location}`
}));

// Transform categories
const transformedCategories = categories.map(cat => ({
    id: cat.id,
    name: cat.name,
    slug: slugify(cat.name),
    icon: cat.icon,
    productCount: cat.count,
    description: `Shop ${cat.name.toLowerCase()} online`
}));

// Create the output data
const outputData = {
    vendors: transformedVendors,
    categories: transformedCategories,
    products: transformedProducts,
    metadata: {
        totalProducts: transformedProducts.length,
        totalCategories: transformedCategories.length,
        totalVendors: transformedVendors.length,
        lastUpdated: new Date().toISOString()
    }
};

// Write to JSON files
const dataDir = path.join(__dirname, '../src/data');
if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
}

fs.writeFileSync(
    path.join(dataDir, 'products.json'),
    JSON.stringify(transformedProducts, null, 2)
);

fs.writeFileSync(
    path.join(dataDir, 'vendors.json'),
    JSON.stringify(transformedVendors, null, 2)
);

fs.writeFileSync(
    path.join(dataDir, 'categories.json'),
    JSON.stringify(transformedCategories, null, 2)
);

fs.writeFileSync(
    path.join(dataDir, 'all-data.json'),
    JSON.stringify(outputData, null, 2)
);

console.log('✅ Migration complete!');
console.log(`✅ ${transformedProducts.length} products migrated`);
console.log(`✅ ${transformedCategories.length} categories migrated`);
console.log(`✅ ${transformedVendors.length} vendors migrated`);
console.log('\nFiles created:');
console.log('  - src/data/products.json');
console.log('  - src/data/vendors.json');
console.log('  - src/data/categories.json');
console.log('  - src/data/all-data.json');

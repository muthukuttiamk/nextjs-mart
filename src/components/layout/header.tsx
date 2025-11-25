"use client";

import Link from "next/link";
import { useState } from "react";
import { useCartStore } from "@/store/cart-store";
import { useWishlistStore } from "@/store/wishlist-store";

export function Header() {
    const [searchQuery, setSearchQuery] = useState("");
    const [isSearchFocused, setIsSearchFocused] = useState(false);
    const cartItems = useCartStore((state) => state.items);
    const wishlistItems = useWishlistStore((state) => state.items);

    return (
        <header className="sticky top-0 z-50 bg-white shadow-md">
            {/* Top Bar */}
            <div className="bg-gradient-to-r from-blue-600 to-blue-700">
                <div className="container">
                    <div className="flex items-center justify-between h-16">
                        {/* Logo */}
                        <Link href="/" className="flex items-center gap-3 group">
                            <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
                                <span className="text-2xl">🛒</span>
                            </div>
                            <div>
                                <div className="text-white font-bold text-xl tracking-tight">
                                    AtoZ Mart
                                </div>
                                <div className="text-blue-200 text-xs font-medium">
                                    Fresh & Fast Delivery
                                </div>
                            </div>
                        </Link>

                        {/* Search Bar */}
                        <div className="hidden md:flex flex-1 max-w-2xl mx-8">
                            <div className={`relative w-full transition-all ${isSearchFocused ? 'scale-105' : ''}`}>
                                <input
                                    type="text"
                                    placeholder="Search for products, brands and more..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    onFocus={() => setIsSearchFocused(true)}
                                    onBlur={() => setIsSearchFocused(false)}
                                    className="w-full h-11 px-5 pr-12 rounded-lg border-2 border-transparent focus:border-white bg-white/95 backdrop-blur text-gray-900 placeholder-gray-500 transition-all outline-none"
                                />
                                <button className="absolute right-3 top-1/2 -translate-y-1/2 text-blue-600 hover:text-blue-700">
                                    <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                    </svg>
                                </button>
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="flex items-center gap-6">
                            {/* Login */}
                            <Link href="/account">
                                <button className="hidden md:flex items-center gap-2 px-6 py-2.5 bg-white text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
                                    <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                    </svg>
                                    Login
                                </button>
                            </Link>

                            {/* Wishlist */}
                            <Link href="/wishlist" className="relative group">
                                <div className="p-2.5 rounded-lg bg-white/10 hover:bg-white/20 transition-colors">
                                    <svg width="24" height="24" fill="none" stroke="white" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                    </svg>
                                    {wishlistItems.length > 0 && (
                                        <span className="absolute -top-1 -right-1 w-5 h-5 bg-orange-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
                                            {wishlistItems.length}
                                        </span>
                                    )}
                                </div>
                            </Link>

                            {/* Cart */}
                            <Link href="/cart" className="relative group">
                                <div className="p-2.5 rounded-lg bg-white/10 hover:bg-white/20 transition-colors">
                                    <svg width="24" height="24" fill="none" stroke="white" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                                    </svg>
                                    {cartItems.length > 0 && (
                                        <span className="absolute -top-1 -right-1 w-5 h-5 bg-orange-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
                                            {cartItems.length}
                                        </span>
                                    )}
                                </div>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            {/* Navigation Bar */}
            <div className="border-b border-gray-200">
                <div className="container">
                    <nav className="flex items-center gap-8 h-14 overflow-x-auto scrollbar-hide">
                        <Link href="/category/vegetables-fruits" className="text-sm font-semibold text-gray-700 hover:text-blue-600 whitespace-nowrap transition-colors">
                            Vegetables & Fruits
                        </Link>
                        <Link href="/category/dairy-bakery" className="text-sm font-semibold text-gray-700 hover:text-blue-600 whitespace-nowrap transition-colors">
                            Dairy & Bakery
                        </Link>
                        <Link href="/category/grocery-staples" className="text-sm font-semibold text-gray-700 hover:text-blue-600 whitespace-nowrap transition-colors">
                            Grocery
                        </Link>
                        <Link href="/category/oils-masalas" className="text-sm font-semibold text-gray-700 hover:text-blue-600 whitespace-nowrap transition-colors">
                            Oils & Spices
                        </Link>
                        <Link href="/category/snacks-biscuits" className="text-sm font-semibold text-gray-700 hover:text-blue-600 whitespace-nowrap transition-colors">
                            Snacks
                        </Link>
                        <Link href="/category/beverages" className="text-sm font-semibold text-gray-700 hover:text-blue-600 whitespace-nowrap transition-colors">
                            Beverages
                        </Link>
                        <Link href="/offers" className="text-sm font-bold text-orange-600 hover:text-orange-700 whitespace-nowrap transition-colors flex items-center gap-1">
                            <span>🔥</span> Offers
                        </Link>
                    </nav>
                </div>
            </div>
        </header>
    );
}

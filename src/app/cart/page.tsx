"use client";

import Link from "next/link";
import { useCartStore } from "@/store/cart-store";
import { formatCurrency } from "@/lib/utils/cn";

export default function CartPage() {
    const { items, removeItem, updateQuantity, clearCart } = useCartStore();

    const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
    const deliveryFee = subtotal >= 500 ? 0 : 40;
    const total = subtotal + deliveryFee;

    const categoryEmojis: Record<string, string> = {
        "Vegetables & Fruits": "🥬",
        "Dairy & Bakery": "🥛",
        "Grocery & Staples": "🌾",
        "Oils & Masalas": "🌶️",
        "Snacks & Biscuits": "🍪",
        "Beverages": "🥤",
        "Personal Care": "🧴",
        "Baby Products": "👶",
        "Household Items": "🧹",
        "Meat & Frozen": "🍗",
        "Health & Wellness": "💊"
    };

    if (items.length === 0) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center py-20">
                <div className="text-center max-w-md px-6">
                    <div className="w-40 h-40 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center mx-auto mb-8">
                        <span className="text-7xl">🛒</span>
                    </div>
                    <h2 className="text-4xl font-bold text-gray-900 mb-4">Your cart is empty</h2>
                    <p className="text-gray-600 mb-10 text-lg leading-relaxed">
                        Looks like you haven't added anything to your cart yet
                    </p>
                    <Link href="/">
                        <button className="btn btn-primary px-10 py-5 text-base">
                            <svg width="22" height="22" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                            </svg>
                            Start Shopping
                        </button>
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 py-12">
            <div className="container">
                {/* Header - Professional Spacing */}
                <div className="mb-10">
                    <h1 className="text-4xl font-bold text-gray-900 mb-3">Shopping Cart</h1>
                    <p className="text-gray-600 text-lg">{items.length} {items.length === 1 ? 'item' : 'items'} in your cart</p>
                </div>

                <div className="grid lg:grid-cols-3 gap-10">
                    {/* Cart Items - Professional Spacing */}
                    <div className="lg:col-span-2 space-y-6">
                        {items.map((item, index) => (
                            <div key={`cart-item-${item.product.id}-${index}`} className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
                                <div className="flex gap-8">
                                    {/* Product Image - Professional Size */}
                                    <div className="w-32 h-32 bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl flex items-center justify-center flex-shrink-0">
                                        <span className="text-6xl">{categoryEmojis[item.product.category] || "📦"}</span>
                                    </div>

                                    {/* Product Info - Professional Spacing */}
                                    <div className="flex-1 min-w-0">
                                        <div className="flex justify-between gap-6 mb-3">
                                            <Link href={`/product/${item.product.slug}`} className="hover:text-blue-600 transition-colors">
                                                <h3 className="font-bold text-gray-900 text-xl line-clamp-2 leading-tight">
                                                    {item.product.name}
                                                </h3>
                                            </Link>
                                            <button
                                                onClick={() => removeItem(item.product.id)}
                                                className="text-gray-400 hover:text-red-500 transition-colors flex-shrink-0 p-2 rounded-lg hover:bg-red-50"
                                            >
                                                <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                                </svg>
                                            </button>
                                        </div>

                                        <p className="text-base text-gray-600 mb-6">{item.product.unit}</p>

                                        <div className="flex items-center justify-between">
                                            {/* Quantity Controls - Professional Spacing */}
                                            <div className="flex items-center gap-4">
                                                <button
                                                    onClick={() => updateQuantity(item.product.id, Math.max(1, item.quantity - 1))}
                                                    className="w-11 h-11 rounded-lg border-2 border-gray-300 flex items-center justify-center hover:border-blue-500 hover:text-blue-500 hover:bg-blue-50 transition-all"
                                                >
                                                    <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M20 12H4" />
                                                    </svg>
                                                </button>
                                                <span className="w-16 text-center font-bold text-xl">{item.quantity}</span>
                                                <button
                                                    onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                                                    className="w-11 h-11 rounded-lg border-2 border-gray-300 flex items-center justify-center hover:border-blue-500 hover:text-blue-500 hover:bg-blue-50 transition-all"
                                                >
                                                    <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
                                                    </svg>
                                                </button>
                                            </div>

                                            {/* Price - Professional Typography */}
                                            <div className="text-right">
                                                <div className="text-3xl font-bold text-gray-900">
                                                    {formatCurrency(item.product.price * item.quantity)}
                                                </div>
                                                {item.quantity > 1 && (
                                                    <div className="text-sm text-gray-500 mt-1">
                                                        {formatCurrency(item.product.price)} each
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}

                        {/* Clear Cart Button - Professional Spacing */}
                        <button
                            onClick={clearCart}
                            className="text-red-600 hover:text-red-700 font-semibold flex items-center gap-3 transition-colors px-4 py-3 rounded-lg hover:bg-red-50"
                        >
                            <svg width="22" height="22" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                            Clear Cart
                        </button>
                    </div>

                    {/* Order Summary - Professional Spacing */}
                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200 sticky top-24">
                            <h2 className="text-2xl font-bold text-gray-900 mb-8">Order Summary</h2>

                            <div className="space-y-5 mb-8">
                                <div className="flex justify-between text-gray-700 text-base">
                                    <span>Subtotal ({items.length} items)</span>
                                    <span className="font-semibold text-lg">{formatCurrency(subtotal)}</span>
                                </div>
                                <div className="flex justify-between text-gray-700 text-base">
                                    <span>Delivery Fee</span>
                                    <span className="font-semibold text-lg">
                                        {deliveryFee === 0 ? (
                                            <span className="text-green-600">FREE</span>
                                        ) : (
                                            formatCurrency(deliveryFee)
                                        )}
                                    </span>
                                </div>
                                {subtotal < 500 && (
                                    <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-sm text-blue-800">
                                        Add {formatCurrency(500 - subtotal)} more for free delivery!
                                    </div>
                                )}
                                <div className="border-t border-gray-200 pt-5">
                                    <div className="flex justify-between items-baseline">
                                        <span className="text-xl font-semibold text-gray-900">Total</span>
                                        <span className="text-4xl font-bold text-gray-900">{formatCurrency(total)}</span>
                                    </div>
                                </div>
                            </div>

                            <button className="w-full btn btn-primary py-5 text-base mb-4">
                                <svg width="22" height="22" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                                </svg>
                                Proceed to Checkout
                            </button>

                            <Link href="/">
                                <button className="w-full btn btn-ghost py-4 text-base">
                                    Continue Shopping
                                </button>
                            </Link>

                            {/* Trust Badges - Professional Spacing */}
                            <div className="mt-8 pt-8 border-t border-gray-200 space-y-4">
                                <div className="flex items-center gap-4 text-sm text-gray-600">
                                    <svg width="22" height="22" className="text-green-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                    </svg>
                                    <span>Secure checkout</span>
                                </div>
                                <div className="flex items-center gap-4 text-sm text-gray-600">
                                    <svg width="22" height="22" className="text-green-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                    </svg>
                                    <span>Easy returns</span>
                                </div>
                                <div className="flex items-center gap-4 text-sm text-gray-600">
                                    <svg width="22" height="22" className="text-green-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                    </svg>
                                    <span>Quality guaranteed</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

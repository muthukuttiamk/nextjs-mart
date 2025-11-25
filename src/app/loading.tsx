export default function Loading() {
    return (
        <div className="min-h-screen bg-gray-50">
            {/* Hero Skeleton */}
            <div className="bg-gradient-to-br from-blue-600 via-blue-700 to-purple-800">
                <div className="container py-32">
                    <div className="max-w-3xl">
                        <div className="h-8 w-48 bg-white/20 rounded-lg mb-8 animate-pulse" />
                        <div className="h-20 w-full max-w-2xl bg-white/20 rounded-lg mb-6 animate-pulse" />
                        <div className="h-16 w-full max-w-xl bg-white/20 rounded-lg mb-10 animate-pulse" />
                        <div className="flex gap-4">
                            <div className="h-14 w-40 bg-white/20 rounded-lg animate-pulse" />
                            <div className="h-14 w-32 bg-white/20 rounded-lg animate-pulse" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Categories Skeleton */}
            <div className="section bg-white">
                <div className="container">
                    <div className="text-center mb-12">
                        <div className="h-12 w-64 bg-gray-200 rounded-lg mx-auto mb-4 animate-pulse" />
                        <div className="h-6 w-96 bg-gray-200 rounded-lg mx-auto animate-pulse" />
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
                        {[...Array(10)].map((_, i) => (
                            <div key={i} className="bg-gray-100 rounded-2xl p-8 animate-pulse">
                                <div className="w-16 h-16 bg-gray-200 rounded-full mx-auto mb-4" />
                                <div className="h-4 bg-gray-200 rounded mb-2" />
                                <div className="h-3 w-16 bg-gray-200 rounded mx-auto" />
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Products Skeleton */}
            <div className="section bg-gray-50">
                <div className="container">
                    <div className="h-12 w-64 bg-gray-200 rounded-lg mb-10 animate-pulse" />
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
                        {[...Array(12)].map((_, i) => (
                            <div key={i} className="bg-white rounded-xl p-4 border border-gray-200 animate-pulse">
                                <div className="aspect-square bg-gray-100 rounded-lg mb-4" />
                                <div className="h-4 bg-gray-200 rounded mb-2" />
                                <div className="h-4 w-3/4 bg-gray-200 rounded mb-3" />
                                <div className="h-6 bg-gray-200 rounded mb-2" />
                                <div className="h-10 bg-gray-200 rounded" />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

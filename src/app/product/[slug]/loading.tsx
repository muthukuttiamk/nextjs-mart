export default function ProductLoading() {
    return (
        <div className="container mx-auto px-4 py-8">
            {/* Breadcrumb Skeleton */}
            <div className="h-4 w-48 bg-neutral-lightGray/20 rounded mb-6 animate-pulse"></div>

            <div className="grid md:grid-cols-2 gap-8 mb-12">
                {/* Image Skeleton */}
                <div className="aspect-square bg-neutral-lightGray/20 rounded-lg animate-pulse"></div>

                {/* Info Skeleton */}
                <div className="space-y-4">
                    <div className="h-8 w-3/4 bg-neutral-lightGray/20 rounded animate-pulse"></div>
                    <div className="h-4 w-32 bg-neutral-lightGray/20 rounded animate-pulse"></div>
                    <div className="h-10 w-40 bg-neutral-lightGray/20 rounded animate-pulse"></div>
                    <div className="h-4 w-24 bg-neutral-lightGray/20 rounded animate-pulse"></div>
                    <div className="h-20 w-full bg-neutral-lightGray/20 rounded animate-pulse"></div>
                    <div className="h-12 w-full bg-neutral-lightGray/20 rounded animate-pulse"></div>
                </div>
            </div>

            {/* Related Products Skeleton */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {[...Array(6)].map((_, i) => (
                    <div key={i} className="space-y-2">
                        <div className="aspect-square bg-neutral-lightGray/20 rounded-lg animate-pulse"></div>
                        <div className="h-4 w-full bg-neutral-lightGray/20 rounded animate-pulse"></div>
                        <div className="h-4 w-2/3 bg-neutral-lightGray/20 rounded animate-pulse"></div>
                    </div>
                ))}
            </div>
        </div>
    );
}

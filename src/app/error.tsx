"use client";

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    return (
        <div className="container mx-auto px-4 py-16 text-center">
            <h2 className="text-3xl font-heading font-bold mb-4">Something went wrong!</h2>
            <p className="text-neutral-lightGray mb-8">
                {error.message || "An unexpected error occurred"}
            </p>
            <button
                onClick={reset}
                className="btn btn-primary"
            >
                Try again
            </button>
        </div>
    );
}

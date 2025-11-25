export default function NotFound() {
    return (
        <div className="container mx-auto px-4 py-16 text-center">
            <h1 className="text-6xl font-heading font-bold mb-4">404</h1>
            <h2 className="text-2xl font-semibold mb-4">Page Not Found</h2>
            <p className="text-neutral-lightGray mb-8">
                Sorry, the page you're looking for doesn't exist.
            </p>
            <a
                href="/"
                className="btn btn-primary"
            >
                Go Home
            </a>
        </div>
    );
}

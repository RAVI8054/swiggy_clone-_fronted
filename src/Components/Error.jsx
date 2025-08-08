
import { useRouteError, Link } from 'react-router-dom';
function Error() {
    const error = useRouteError();
    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100 p-6">
            <div className="text-center max-w-lg">
                <h1 className="text-4xl font-bold text-red-600 mb-4">Oops!</h1>
                <p className="text-lg text-gray-800 mb-2">
                    {error.status} - {error.statusText || "Something went wrong"}
                </p>
                <p className="text-sm text-gray-600 mb-6">
                    {error.data || "We couldn't find the page you were looking for."}
                </p>
                <Link
                    to="/"
                    className="inline-block bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition"
                >
                    Go back home
                </Link>
            </div>
        </div>
    );
}

export default Error;

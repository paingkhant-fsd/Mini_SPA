import { Link } from "react-router-dom";

function NotFound() {
  return (
    <section className="flex grow items-center bg-gray-100">
      <div className="mx-auto text-center md:text-left">
        <h2 className="mb-4 text-3xl font-bold md:text-5xl">404</h2>
        <p className="mb-8 text-lg text-gray-700 md:text-xl">
          Oops! The page you're looking for doesn't exist.
        </p>
        <Link
          to="/"
          className="rounded-md bg-gray-600 px-6 py-3 text-white shadow hover:bg-sky-700"
        >
          Go Back Home
        </Link>
      </div>
    </section>
  );
}

export default NotFound;

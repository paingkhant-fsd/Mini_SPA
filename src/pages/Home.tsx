import { Link } from "react-router-dom";

function Home() {
  return (
    <section className="flex grow items-center bg-gray-100">
      <div className="text-center mx-auto p-8 md:text-left">
        <h1 className="mb-4 text-3xl font-bold md:text-5xl">
          Welcome to our Fashion Shop
        </h1>
        <p className="mb-8 text-lg text-gray-700 md:text-xl">
          This is a simple landing page built with React, TypeScript and Tailwind CSS.
        </p>
        <Link
          to="/shop"
          className="rounded-md bg-gray-600 px-6 py-4 text-white hover:bg-gray-700 shadow">
          Get Started
        </Link>
      </div>
    </section>
  );
}

export default Home;

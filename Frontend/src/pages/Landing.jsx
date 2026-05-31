import { Link } from "react-router-dom";

const Landing = () => {

  return (
    <div className="min-h-screen bg-amber-50 flex flex-col justify-center items-center">

      <h1 className="text-5xl font-bold">
        ChefConnect
      </h1>

      <p className="mt-4">
        Find Professional Chefs
      </p>

      <div className="flex gap-5 mt-8">

        <Link
          to="/login"
          className="bg-amber-500 text-white px-6 py-3 rounded"
        >
          Login
        </Link>

        <Link
          to="/register"
          className="bg-black text-white px-6 py-3 rounded"
        >
          Register
        </Link>

      </div>

    </div>
  );
};

export default Landing;
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const Navbar = () => {

  const { user, logout } =
    useContext(AuthContext);

  return (
    <nav className="bg-white shadow p-4 flex justify-between">
      <h1 className="font-bold text-amber-500">
        ChefConnect
      </h1>

      <div className="flex gap-4 items-center">
        <span>{user?.name}</span>

        <button
          onClick={logout}
          className="bg-red-500 text-white px-3 py-1 rounded"
        >
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
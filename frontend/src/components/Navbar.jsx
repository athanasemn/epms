import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-blue-600 text-white p-4">
      <div className="flex gap-4 sm:gap-6 md:gap-6 lg:gap-8">

        <Link
          to="/employee"
          className="hover:underline"
        >
          Employee
        </Link>

        <Link
          to="/department"
          className="hover:underline"
        >
          Department
        </Link>

        <Link
          to="/salary"
          className="hover:underline"
        >
          Salary
        </Link>

        <Link
          to="/reports"
          className="hover:underline"
        >
          Reports
        </Link>

        <Link
          to="/"
          className="text-red-500 text-lg bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded"
        >
          Logout
        </Link>

      </div>
    </nav>
  );
}

export default Navbar;

import { Link } from 'react-router-dom';

function Nav() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 px-4 py-4">

      <div className="mx-auto flex w-fit items-center gap-8 rounded-xl bg-white px-6 py-3 shadow-lg">

        {/* Logo and Brand Name */}
        <Link to="/" className="flex items-center gap-2">

          <img
            src="/images/img/newlogo.png"
            alt="Foko Removals Logo"
            className="w-8 h-8 object-contain"
          />

          <span className="text-2xl font-bold tracking-tight text-blue-600">
            FOKOREMOVALS
          </span>

        </Link>

        {/* Navigation Links */}
        <div className="flex items-center gap-6">

          <Link
            to="/"
            className="text-lg text-blue-600 hover:text-blue-800 transition-colors"
          >
            Home
          </Link>

          <Link
            to="/services"
            className="text-lg text-gray-500 hover:text-blue-600 transition-colors"
          >
            Services
          </Link>

          <Link
            to="/contact"
            className="text-lg text-gray-500 hover:text-blue-600 transition-colors"
          >
            Contact
          </Link>

        </div>

      </div>

    </nav>
  );
}

export default Nav;

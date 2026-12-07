
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const closeMenu = () => setMenuOpen(false);

  const servicesLink = '/services#our-services';

  return (
    <nav className="fixed top-0 left-0 z-50 w-full px-3 py-3 sm:px-4">

      <div className="mx-auto flex max-w-[1250px] items-center justify-between rounded-xl bg-white px-4 py-3 shadow-lg sm:px-6">

        {/* Logo and Brand Name */}
        <Link
          to="/"
          onClick={closeMenu}
          className="flex shrink-0 items-center gap-2"
        >
          <img
            src="/images/img/newlogo.png"
            alt="Foko Removals Logo"
            className="h-8 w-8 object-contain sm:h-10 sm:w-10"
          />

          <span className="text-lg font-bold tracking-tight text-blue-600 sm:text-2xl">
            FOKOREMOVALS
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-6 md:flex lg:gap-8">

          <Link
            to="/"
            className={`text-base transition-colors lg:text-lg ${
              location.pathname === '/'
                ? 'font-semibold text-blue-600'
                : 'text-gray-500 hover:text-blue-600'
            }`}
          >
            Home
          </Link>

          <Link
            to={servicesLink}
            className={`text-base transition-colors lg:text-lg ${
              location.pathname === '/services'
                ? 'font-semibold text-blue-600'
                : 'text-gray-500 hover:text-blue-600'
            }`}
          >
            Services
          </Link>

          <Link
            to="/contact"
            className={`text-base transition-colors lg:text-lg ${
              location.pathname === '/contact'
                ? 'font-semibold text-blue-600'
                : 'text-gray-500 hover:text-blue-600'
            }`}
          >
            Contact
          </Link>

        </div>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-lg transition hover:bg-gray-100 md:hidden"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? (
            <span className="text-3xl leading-none text-blue-600">
              ×
            </span>
          ) : (
            <>
              <span className="h-0.5 w-6 rounded-full bg-blue-600"></span>
              <span className="h-0.5 w-6 rounded-full bg-blue-600"></span>
              <span className="h-0.5 w-6 rounded-full bg-blue-600"></span>
            </>
          )}
        </button>

      </div>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="mx-auto mt-2 max-w-[1250px] rounded-xl bg-white p-5 shadow-lg md:hidden">

          <div className="flex flex-col gap-5">

            <Link
              to="/"
              onClick={closeMenu}
              className={`text-base font-medium transition-colors ${
                location.pathname === '/'
                  ? 'text-blue-600'
                  : 'text-gray-600 hover:text-blue-600'
              }`}
            >
              Home
            </Link>

            <Link
              to={servicesLink}
              onClick={closeMenu}
              className={`text-base font-medium transition-colors ${
                location.pathname === '/services'
                  ? 'text-blue-600'
                  : 'text-gray-600 hover:text-blue-600'
              }`}
            >
              Services
            </Link>

            <Link
              to="/contact"
              onClick={closeMenu}
              className={`text-base font-medium transition-colors ${
                location.pathname === '/contact'
                  ? 'text-blue-600'
                  : 'text-gray-600 hover:text-blue-600'
              }`}
            >
              Contact
            </Link>

          </div>

        </div>
      )}

    </nav>
  );
}

export default Nav;

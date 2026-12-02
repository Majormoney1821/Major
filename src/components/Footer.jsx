
import { Link } from 'react-router-dom';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import {
  faPhone,
  faEnvelope,
  faLocationDot
} from '@fortawesome/free-solid-svg-icons';

function Footer() {
  return (
    <footer className="bg-gray-900 px-6 py-14 text-white">

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 md:grid-cols-3">

        {/* Company Information */}
        <div>
          <h2 className="mb-4 text-2xl font-bold text-blue-500">
            FOKOREMOVALS
          </h2>

          <p className="max-w-sm leading-relaxed text-gray-400">
            Making your moving experience simple, safe and
            stress-free. Reliable removal services across the UK.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="mb-4 text-lg font-semibold">
            Quick Links
          </h3>

          <div className="flex flex-col gap-3 text-gray-400">

            <Link to="/" className="hover:text-blue-400 transition-colors">
              Home
            </Link>

            <Link to="/services" className="hover:text-blue-400 transition-colors">
              Services
            </Link>

            <Link to="/contact" className="hover:text-blue-400 transition-colors">
              Contact
            </Link>

          </div>
        </div>

        {/* Contact Information */}
        <div>
          <h3 className="mb-4 text-lg font-semibold">
            Contact Us
          </h3>

          <div className="flex flex-col gap-4 text-gray-400">

            <a
              href="tel:07920021955"
              className="flex items-center gap-3 hover:text-blue-400 transition-colors"
            >
              <FontAwesomeIcon icon={faPhone} className="text-blue-500" />
              07920021955
            </a>

            <a
              href="mailto:info@fokoremovals.co.uk"
              className="flex items-center gap-3 hover:text-blue-400 transition-colors"
            >
              <FontAwesomeIcon icon={faEnvelope} className="text-blue-500" />
              info@fokoremovals.co.uk
            </a>

            <p className="flex items-center gap-3">
              <FontAwesomeIcon icon={faLocationDot} className="text-blue-500" />
              Loughborough, UK
            </p>

          </div>
        </div>

      </div>

      
      <div className="mx-auto mt-12 max-w-7xl border-t border-gray-700 pt-6 text-center text-sm text-gray-500">
         2026 FokoRemovals.
      </div>

    </footer>
  );
}

export default Footer;

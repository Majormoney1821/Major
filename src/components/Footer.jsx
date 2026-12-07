
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import {
  faPhone,
  faEnvelope,
  faLocationDot
} from '@fortawesome/free-solid-svg-icons';

function Footer() {
  return (
    <footer className="bg-gray-900 px-4 py-10 text-white sm:px-6 sm:py-14">

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 sm:gap-10 md:grid-cols-3">

        {/* Company Information */}
        <div className="text-center md:text-left">
          <h2 className="mb-4 text-2xl font-bold text-blue-500">
            FOKOREMOVALS
          </h2>

          <p className="mx-auto max-w-sm text-sm leading-relaxed text-gray-400 sm:text-base md:mx-0">
            Making your moving experience simple, safe and
            stress-free. Reliable removal services across the UK.
          </p>
        </div>

        {/* Quick Links */}
        <div className="text-center md:text-left">
          <h3 className="mb-4 text-lg font-semibold">
            Quick Links
          </h3>

          <div className="flex flex-col items-center gap-3 text-sm text-gray-400 sm:text-base md:items-start">

            <Link
              to="/"
              className="transition-colors hover:text-blue-400"
            >
              Home
            </Link>

            <Link
              to="/services"
              className="transition-colors hover:text-blue-400"
            >
              Services
            </Link>

            <Link
              to="/contact"
              className="transition-colors hover:text-blue-400"
            >
              Contact
            </Link>

          </div>
        </div>

        {/* Contact Information */}
        <div className="text-center md:text-left">
          <h3 className="mb-4 text-lg font-semibold">
            Contact Us
          </h3>

          <div className="flex flex-col items-center gap-4 text-sm text-gray-400 sm:text-base md:items-start">

            <a
              href="tel:07920021955"
              className="flex items-center gap-3 transition-colors hover:text-blue-400"
            >
              <FontAwesomeIcon
                icon={faPhone}
                className="shrink-0 text-blue-500"
              />
              07920021955
            </a>

            <a
              href="mailto:info@fokoremovals.co.uk"
              className="flex items-center gap-3 break-all transition-colors hover:text-blue-400"
            >
              <FontAwesomeIcon
                icon={faEnvelope}
                className="shrink-0 text-blue-500"
              />
              info@fokoremovals.co.uk
            </a>

            <p className="flex items-center gap-3">
              <FontAwesomeIcon
                icon={faLocationDot}
                className="shrink-0 text-blue-500"
              />
              Loughborough, UK
            </p>

          </div>
        </div>

      </div>

      {/* Copyright */}
      <div className="mx-auto mt-10 max-w-7xl border-t border-gray-700 pt-6 text-center text-xs text-gray-500 sm:mt-12 sm:text-sm">
        © 2026 FokoRemovals. All rights reserved.
      </div>

    </footer>
  );
}

export default Footer;


import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import {
  faPhone,
  faEnvelope
} from '@fortawesome/free-solid-svg-icons';

function Hero() {
  return (
    <section
      className="relative min-h-screen bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: "url('/images/img/newback.png')"
      }}
    >

      {/* Dark Background Overlay */}
      <div className="absolute inset-0 bg-black/65"></div>

      {/* Hero Content */}
      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 pb-12 pt-36 md:grid-cols-2">

        {/* Left Side */}
        <div className="text-white">

          <p className="mb-4 text-sm font-semibold">
            Trusted By 100+ 👥
          </p>

          <h1 className="mb-4 text-4xl font-bold leading-tight md:text-5xl">
            <span className="text-blue-500">Foko Removals</span> Your
            <br />
            Move, Our Mission
          </h1>

          <p className="mb-7 max-w-lg text-lg leading-relaxed text-gray-200">
            Reliable man & van and removal services, based in
            Loughborough, serving across the UK.
          </p>

          {/* Phone Number */}
          <a
            href="tel:07920021955"
            className="mb-8 flex items-center gap-3 hover:text-blue-400"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20">
              <FontAwesomeIcon icon={faPhone} />
            </span>

            <span className="font-semibold">
              07920021955
            </span>
          </a>

          {/* Email Address */}
          <a
            href="mailto:info@fokoremovals.co.uk"
            className="flex items-center gap-3 hover:text-blue-400"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20">
              <FontAwesomeIcon icon={faEnvelope} />
            </span>

            <span className="font-semibold">
              info@fokoremovals.co.uk
            </span>
          </a>

        </div>

        {/* Right Side - Contact Form */}
        <div className="w-full max-w-md rounded-xl border border-white/20 bg-white/10 p-6 shadow-xl backdrop-blur-md md:ml-auto">

          <h2 className="mb-7 text-center text-2xl font-bold text-white">
            Client Contact Form
          </h2>

          <form onSubmit={(e) => e.preventDefault()}>

            {/* Name */}
            <div className="mb-5">
              <label className="mb-2 block font-semibold text-white">
                Name
              </label>

              <input
                type="text"
                required
                placeholder="Enter your name"
                className="w-full border-b border-gray-400 bg-transparent py-2 text-white outline-none placeholder:text-gray-300 focus:border-blue-500"
              />
            </div>

            {/* Email */}
            <div className="mb-5">
              <label className="mb-2 block font-semibold text-white">
                Email
              </label>

              <input
                type="email"
                required
                placeholder="Enter your email"
                className="w-full border-b border-gray-400 bg-transparent py-2 text-white outline-none placeholder:text-gray-300 focus:border-blue-500"
              />
            </div>

            {/* Phone */}
            <div className="mb-5">
              <label className="mb-2 block font-semibold text-white">
                Phone Number
              </label>

              <input
                type="tel"
                required
                placeholder="Enter your phone number"
                className="w-full border-b border-gray-400 bg-transparent py-2 text-white outline-none placeholder:text-gray-300 focus:border-blue-500"
              />
            </div>

            {/* Address */}
            <div className="mb-5">
              <label className="mb-2 block font-semibold text-white">
                Address
              </label>

              <input
                type="text"
                required
                placeholder="Enter your address"
                className="w-full border-b border-gray-400 bg-transparent py-2 text-white outline-none placeholder:text-gray-300 focus:border-blue-500"
              />
            </div>

            {/* Message */}
            <div className="mb-6">
              <label className="mb-2 block font-semibold text-white">
                Message
              </label>

              <textarea
                rows="3"
                required
                placeholder="Type your message..."
                className="w-full resize-none border-b border-gray-400 bg-transparent py-2 text-white outline-none placeholder:text-gray-300 focus:border-blue-500"
              ></textarea>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full rounded-full bg-linear-to-r from-blue-600 to-blue-400 py-3 font-bold text-white transition hover:from-blue-700 hover:to-blue-500"
            >
              Send Message
            </button>

          </form>

        </div>

      </div>

    </section>
  );
}

export default Hero;

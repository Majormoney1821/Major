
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
      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-4 pb-12 pt-32 sm:px-6 sm:pt-36 md:grid-cols-2 md:gap-8 lg:gap-12 lg:px-8">

        {/* Left Side */}
        <div className="w-full text-white">

          <p className="mb-4 text-sm font-semibold sm:text-base">
            Trusted By 100+ 👥
          </p>

          <h1 className="mb-5 text-3xl font-bold leading-tight sm:text-4xl md:text-4xl lg:text-5xl">
            <span className="text-blue-500">
              Foko Removals
            </span>{' '}
            Your Move, Our Mission
          </h1>

          <p className="mb-7 max-w-lg text-base leading-relaxed text-gray-200 sm:text-lg">
            Reliable man & van and removal services, based in
            Loughborough, serving across the UK.
          </p>

          {/* Phone Number */}
          <a
            href="tel:07920021955"
            className="mb-6 flex w-fit items-center gap-3 transition hover:text-blue-400"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/20">
              <FontAwesomeIcon icon={faPhone} />
            </span>

            <span className="text-sm font-semibold sm:text-base">
              07920021955
            </span>
          </a>

          {/* Email Address */}
          <a
            href="mailto:info@fokoremovals.co.uk"
            className="flex w-fit items-center gap-3 transition hover:text-blue-400"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/20">
              <FontAwesomeIcon icon={faEnvelope} />
            </span>

            <span className="break-all text-sm font-semibold sm:text-base">
              info@fokoremovals.co.uk
            </span>
          </a>

        </div>

        {/* Right Side - Contact Form */}
        <div className="w-full min-w-0 rounded-xl border border-white/20 bg-white/10 p-4 shadow-xl backdrop-blur-md sm:p-6 md:ml-auto md:max-w-md">

          <h2 className="mb-6 text-center text-xl font-bold text-white sm:mb-7 sm:text-2xl">
            Client Contact Form
          </h2>

          <form onSubmit={(e) => e.preventDefault()}>

            {/* Name */}
            <div className="mb-5">
              <label className="mb-2 block text-sm font-semibold text-white sm:text-base">
                Name
              </label>

              <input
                type="text"
                required
                placeholder="Enter your name"
                className="w-full min-w-0 border-b border-gray-400 bg-transparent py-2 text-sm text-white outline-none placeholder:text-gray-300 focus:border-blue-500 sm:text-base"
              />
            </div>

            {/* Email */}
            <div className="mb-5">
              <label className="mb-2 block text-sm font-semibold text-white sm:text-base">
                Email
              </label>

              <input
                type="email"
                required
                placeholder="Enter your email"
                className="w-full min-w-0 border-b border-gray-400 bg-transparent py-2 text-sm text-white outline-none placeholder:text-gray-300 focus:border-blue-500 sm:text-base"
              />
            </div>

            {/* Phone */}
            <div className="mb-5">
              <label className="mb-2 block text-sm font-semibold text-white sm:text-base">
                Phone Number
              </label>

              <input
                type="tel"
                required
                placeholder="Enter your phone number"
                className="w-full min-w-0 border-b border-gray-400 bg-transparent py-2 text-sm text-white outline-none placeholder:text-gray-300 focus:border-blue-500 sm:text-base"
              />
            </div>

            {/* Address */}
            <div className="mb-5">
              <label className="mb-2 block text-sm font-semibold text-white sm:text-base">
                Address
              </label>

              <input
                type="text"
                required
                placeholder="Enter your address"
                className="w-full min-w-0 border-b border-gray-400 bg-transparent py-2 text-sm text-white outline-none placeholder:text-gray-300 focus:border-blue-500 sm:text-base"
              />
            </div>

            {/* Message */}
            <div className="mb-6">
              <label className="mb-2 block text-sm font-semibold text-white sm:text-base">
                Message
              </label>

              <textarea
                rows="3"
                required
                placeholder="Type your message..."
                className="w-full min-w-0 resize-none border-b border-gray-400 bg-transparent py-2 text-sm text-white outline-none placeholder:text-gray-300 focus:border-blue-500 sm:text-base"
              ></textarea>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full rounded-full bg-gradient-to-r from-blue-600 to-blue-400 py-3 text-sm font-bold text-white transition hover:from-blue-700 hover:to-blue-500 sm:text-base"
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

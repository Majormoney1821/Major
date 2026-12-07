
import { Link } from 'react-router-dom';

function HomeOffer() {
  return (
    <section className="bg-white px-4 py-14 sm:px-6 sm:py-16 md:py-20">

      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-10 grid grid-cols-1 items-end gap-5 sm:mb-12 md:grid-cols-2 md:gap-6">

          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-600">
              Foko Removals
            </p>

            <h2 className="text-3xl font-bold leading-tight text-gray-900 sm:text-4xl md:text-5xl">
              What We Offer at
              <span className="text-blue-600"> Fokoremovals</span>
            </h2>
          </div>

          <p className="max-w-xl text-base leading-relaxed text-gray-600 sm:text-lg md:ml-auto">
            We provide reliable and professional removal services
            designed to make your moving experience simple,
            safe and stress-free.
          </p>

        </div>

        {/* Service Cards */}
        <div className="grid grid-cols-1 gap-6 sm:gap-7 md:grid-cols-2 lg:grid-cols-3">

          {/* House Removals */}
          <div className="group min-w-0 overflow-hidden rounded-2xl bg-gray-50 shadow-md transition duration-300 hover:-translate-y-2 hover:shadow-xl">

            <div className="h-52 overflow-hidden sm:h-60 lg:h-64">
              <img
                src="/images/img/adam mover 1.png"
                alt="House removals"
                loading="lazy"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
              />
            </div>

            <div className="p-5 sm:p-7">

              <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-blue-600">
                Our Services
              </p>

              <h3 className="mb-3 text-xl font-bold text-gray-900 sm:text-2xl">
                House Removals
              </h3>

              <p className="mb-6 text-sm leading-relaxed text-gray-600 sm:text-base">
                Moving to a new home? We provide safe and
                reliable house removal services to make
                your move stress-free.
              </p>

              <Link
                to="/services"
                className="inline-block font-semibold text-blue-600 transition hover:text-blue-800"
              >
                Learn More →
              </Link>

            </div>
          </div>

          {/* Office Relocation */}
          <div className="group min-w-0 overflow-hidden rounded-2xl bg-gray-50 shadow-md transition duration-300 hover:-translate-y-2 hover:shadow-xl">

            <div className="h-52 overflow-hidden sm:h-60 lg:h-64">
              <img
                src="/images/img/relocate.png"
                alt="Office relocation"
                loading="lazy"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
              />
            </div>

            <div className="p-5 sm:p-7">

              <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-blue-600">
                Our Services
              </p>

              <h3 className="mb-3 text-xl font-bold text-gray-900 sm:text-2xl">
                Office Relocation
              </h3>

              <p className="mb-6 text-sm leading-relaxed text-gray-600 sm:text-base">
                We help businesses relocate their offices
                efficiently, handling equipment and
                furniture with care.
              </p>

              <Link
                to="/services"
                className="inline-block font-semibold text-blue-600 transition hover:text-blue-800"
              >
                Learn More →
              </Link>

            </div>
          </div>

          {/* Man and Van */}
          <div className="group min-w-0 overflow-hidden rounded-2xl bg-gray-50 shadow-md transition duration-300 hover:-translate-y-2 hover:shadow-xl md:col-span-2 lg:col-span-1">

            <div className="h-52 overflow-hidden sm:h-60 lg:h-64">
              <img
                src="/images/img/move.png"
                alt="Man and van removal service"
                loading="lazy"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
              />
            </div>

            <div className="p-5 sm:p-7">

              <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-blue-600">
                Our Services
              </p>

              <h3 className="mb-3 text-xl font-bold text-gray-900 sm:text-2xl">
                Man & Van Services
              </h3>

              <p className="mb-6 text-sm leading-relaxed text-gray-600 sm:text-base">
                Our flexible man and van service is ideal
                for smaller moves, furniture deliveries
                and individual items.
              </p>

              <Link
                to="/services"
                className="inline-block font-semibold text-blue-600 transition hover:text-blue-800"
              >
                Learn More →
              </Link>

            </div>
          </div>

        </div>

        {/* See All Services */}
        <div className="mt-10 text-center sm:mt-12">

          <Link
            to="/services"
            className="inline-block w-full rounded-full bg-blue-600 px-6 py-4 text-center text-sm font-semibold text-white transition hover:bg-blue-700 sm:w-auto sm:px-9 sm:text-base"
          >
            See All What We Offer →
          </Link>

        </div>

      </div>

    </section>
  );
}

export default HomeOffer;

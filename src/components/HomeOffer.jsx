
import { Link } from 'react-router-dom';

function HomeOffer() {
  return (
    <section className="bg-white px-6 py-20">

      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-12 grid grid-cols-1 items-end gap-6 md:grid-cols-2">

          <div>
            <p className="mb-3 font-semibold uppercase tracking-widest text-blue-600">
              Foko Removals
            </p>

            <h2 className="text-3xl font-bold leading-tight text-gray-900 md:text-5xl">
              What We Offer at
              <span className="text-blue-600"> Fokoremovals</span>
            </h2>
          </div>

          <p className="max-w-xl text-lg leading-relaxed text-gray-600 md:ml-auto">
            We provide reliable and professional removal services
            designed to make your moving experience simple,
            safe and stress-free.
          </p>

        </div>

        {/* Service Cards */}
        <div className="grid grid-cols-1 gap-7 md:grid-cols-3">

          {/* House Removals */}
          <div className="group overflow-hidden rounded-2xl bg-gray-50 shadow-md transition duration-300 hover:-translate-y-2 hover:shadow-xl">

            <div className="h-64 overflow-hidden">
              <img
                src="/images/img/adam mover 1.png"
                alt="House removals"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
              />
            </div>

            <div className="p-7">
              <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-blue-600">
                Our Services
              </p>

              <h3 className="mb-3 text-2xl font-bold text-gray-900">
                House Removals
              </h3>

              <p className="mb-6 leading-relaxed text-gray-600">
                Moving to a new home? We provide safe and
                reliable house removal services to make
                your move stress-free.
              </p>

              <Link
                to="/services"
                className="font-semibold text-blue-600 hover:text-blue-800"
              >
                Learn More →
              </Link>
            </div>

          </div>

          {/* Office Relocation */}
          <div className="group overflow-hidden rounded-2xl bg-gray-50 shadow-md transition duration-300 hover:-translate-y-2 hover:shadow-xl">

            <div className="h-64 overflow-hidden">
              <img
                src="/images/img/relocate.png"
                alt="Office relocation"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
              />
            </div>

            <div className="p-7">
              <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-blue-600">
                Our Services
              </p>

              <h3 className="mb-3 text-2xl font-bold text-gray-900">
                Office Relocation
              </h3>

              <p className="mb-6 leading-relaxed text-gray-600">
                We help businesses relocate their offices
                efficiently, handling equipment and
                furniture with care.
              </p>

              <Link
                to="/services"
                className="font-semibold text-blue-600 hover:text-blue-800"
              >
                Learn More →
              </Link>
            </div>

          </div>

          {/* Man and Van */}
          <div className="group overflow-hidden rounded-2xl bg-gray-50 shadow-md transition duration-300 hover:-translate-y-2 hover:shadow-xl">

            <div className="h-64 overflow-hidden">
              <img
                src="/images/img/move.png"
                alt="Man and van removal service"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
              />
            </div>

            <div className="p-7">
              <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-blue-600">
                Our Services
              </p>

              <h3 className="mb-3 text-2xl font-bold text-gray-900">
                Man & Van Services
              </h3>

              <p className="mb-6 leading-relaxed text-gray-600">
                Our flexible man and van service is ideal
                for smaller moves, furniture deliveries
                and individual items.
              </p>

              <Link
                to="/services"
                className="font-semibold text-blue-600 hover:text-blue-800"
              >
                Learn More →
              </Link>
            </div>

          </div>

        </div>

        {/* See All Services */}
        <div className="mt-12 text-center">
          <Link
            to="/services"
            className="inline-block rounded-full bg-blue-600 px-9 py-4 font-semibold text-white transition hover:bg-blue-700"
          >
            See All What We Offer →
          </Link>
        </div>

      </div>

    </section>
  );
}

export default HomeOffer;

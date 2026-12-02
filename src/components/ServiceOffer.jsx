
function ServiceOffer() {
  return (
    <section className="bg-white px-6 py-16">

      <div className="mx-auto max-w-7xl">

        {/* Heading and Description */}
        <div className="mb-12 grid grid-cols-1 gap-8 md:grid-cols-3">

          <div className="md:col-span-2">
            <h2 className="text-4xl font-normal leading-tight text-gray-900 md:text-5xl">
              What we offer at
              <span className="mt-3 block text-blue-600">
                Fokoremovals
              </span>
            </h2>

            <p className="mt-6 max-w-lg text-lg leading-relaxed text-gray-500">
              Trusted experts in home and office relocations,
              furniture collection and timely delivery
            </p>
          </div>

          <div className="flex items-start md:justify-end">
            <p className="max-w-xs text-lg leading-relaxed text-gray-500">
              More than 100 Homes, offices, companies have used
              our services during the years.
            </p>
          </div>

        </div>

        {/* Service Cards */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">

          {/* House Removals */}
          <div className="overflow-hidden rounded-xl bg-white shadow-[0_8px_25px_rgba(37,99,235,0.25)]">
            <img
              src="/images/img/adam mover 1.png"
              alt="House removals"
              className="h-80 w-full object-cover"
            />

            <div className="p-6">
              <h3 className="mb-3 text-lg font-semibold text-gray-900">
                House Removals
              </h3>

              <p className="text-sm leading-relaxed text-gray-600">
                Trusted experts in home and office furniture
                collection and timely delivery.
              </p>
            </div>
          </div>

          {/* Office Relocation */}
          <div className="overflow-hidden rounded-xl bg-white shadow-[0_8px_25px_rgba(37,99,235,0.25)]">
            <img
              src="/images/img/relocate.png"
              alt="Office relocation"
              className="h-80 w-full object-cover"
            />

            <div className="p-6">
              <h3 className="mb-3 text-lg font-semibold text-gray-900">
                Office Relocation
              </h3>

              <p className="text-sm leading-relaxed text-gray-600">
                Seamless moves that minimize downtime and keep
                your business running smoothly.
              </p>
            </div>
          </div>

          {/* Man and Van Services */}
          <div className="overflow-hidden rounded-xl bg-white shadow-[0_8px_25px_rgba(37,99,235,0.25)]">
            <img
              src="/images/img/move.png"
              alt="Man and van services"
              className="h-80 w-full object-cover"
            />

            <div className="p-6">
              <h3 className="mb-3 text-lg font-semibold text-gray-900">
                Man & Van Services
              </h3>

              <p className="text-sm leading-relaxed text-gray-600">
                Flexible transport solutions for small or large
                moves at short notice.
              </p>
            </div>
          </div>

        </div>

      </div>

    </section>
  );
}

export default ServiceOffer;

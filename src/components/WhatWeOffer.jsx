
const services = [
  {
    title: "House Removals",
    description: "Trusted experts in home and office furniture collection and timely delivery.",
    image: "/images/img/adam mover 1.png",
  },
  {
    title: "Office Relocation",
    description: "Seamless moves that minimize downtime and keep your business running smoothly.",
    image: "/images/img/relocate.png",
  },
  {
    title: "Man & Van Services",
    description: "Flexible transport solutions for small or large moves at short notice.",
    image: "/images/img/move.png",
  },
  {
    title: "Furniture and Delivery",
    description: "Reliable furniture collection and delivery, handled with care.",
    image: "/images/img/furniture.png",
  },
  {
    title: "Same Day Or Booked",
    description: "Urgent or planned moves delivered on time.",
    image: "/images/img/time.png",
  },
  {
    title: "Local & National",
    description: "Reliable removals wherever you are moving in the UK.",
    image: "/images/img/world.png",
  },
];

function WhatWeOffer() {
  return (
    <section
      id="our-services"
      className="scroll-mt-24 bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">

        {/* Heading and Description */}
        <div className="mb-10 grid grid-cols-1 gap-6 sm:mb-12 md:grid-cols-3 md:gap-8">

          <div className="md:col-span-2">
            <h2 className="text-3xl font-normal leading-tight text-gray-900 sm:text-4xl md:text-5xl">
              What we offer at
              <span className="mt-2 block text-blue-600 sm:mt-3">
                Fokoremovals
              </span>
            </h2>

            <p className="mt-4 max-w-lg text-base leading-relaxed text-gray-500 sm:mt-6 sm:text-lg">
              Trusted experts in home and office relocations,
              furniture collection and timely delivery.
            </p>
          </div>

          <div className="flex items-start md:justify-end">
            <p className="max-w-xs text-base leading-relaxed text-gray-500 sm:text-lg">
              More than 100 homes, offices and companies have
              used our services over the years.
            </p>
          </div>

        </div>

        {/* Six Service Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-7 lg:grid-cols-3 lg:gap-8">

          {services.map((service) => (
            <div
              key={service.title}
              className="overflow-hidden rounded-xl bg-white shadow-[0_8px_25px_rgba(37,99,235,0.20)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(37,99,235,0.30)]"
            >
              <img
                src={service.image}
                alt={service.title}
                loading="lazy"
                className="h-56 w-full object-cover sm:h-64 lg:h-72 xl:h-80"
              />

              <div className="p-5 sm:p-6">
                <h3 className="mb-3 text-lg font-semibold text-gray-900 sm:text-xl">
                  {service.title}
                </h3>

                <p className="text-sm leading-relaxed text-gray-600 sm:text-base">
                  {service.description}
                </p>
              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default WhatWeOffer;

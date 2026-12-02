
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
              furniture collection and timely delivery.
            </p>
          </div>

          <div className="flex items-start md:justify-end">
            <p className="max-w-xs text-lg leading-relaxed text-gray-500">
              More than 100 homes, offices and companies have
              used our services over the years.
            </p>
          </div>
        </div>

        {/* Six Service Cards */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {services.map((service, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-xl bg-white shadow-[0_8px_25px_rgba(37,99,235,0.25)]"
            >
              <img
                src={service.image}
                alt={service.title}
                className="h-80 w-full object-cover"
              />

              <div className="p-6">
                <h3 className="mb-3 text-lg font-semibold text-gray-900">
                  {service.title}
                </h3>

                <p className="text-sm leading-relaxed text-gray-600">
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

export default ServiceOffer;

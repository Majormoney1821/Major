
function WhyChooseUs() {
  return (
    <section className="bg-white px-4 py-14 sm:px-6 sm:py-16 md:py-20">

      <div className="mx-auto max-w-7xl">

        {/* SECTION HEADING */}
        <div className="mb-10 grid grid-cols-1 gap-6 sm:mb-12 md:mb-16 md:grid-cols-3 md:gap-8">

          <div className="md:col-span-2">

            <h2 className="font-serif text-3xl leading-tight text-gray-900 sm:text-4xl md:text-5xl">
              Why choose
              <span className="mt-2 block text-blue-600">
                Fokoremovals
              </span>
            </h2>

            <p className="mt-5 max-w-lg text-base leading-relaxed text-gray-500 sm:mt-6 sm:text-lg">
              Your trusted partner for stress-free moves across the UK
            </p>

          </div>

          <p className="text-base leading-relaxed text-gray-500 sm:text-lg">
            At Fokoremovalsltd, we combine professionalism,
            reliability and care to make every move smooth
            and hassle-free.
          </p>

        </div>

        {/* FIRST ROW */}
        <div className="mb-6 grid grid-cols-1 gap-5 sm:mb-8 md:grid-cols-2 lg:grid-cols-3">

          {/* CARD 1: TRUCK AND ROAD */}
          <div className="min-w-0 rounded-xl border border-gray-300 bg-white p-4 sm:p-5">

            <div className="relative h-48 overflow-hidden rounded-lg sm:h-56">

              <img
                src="/images/img/road.png"
                alt="Road"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover"
              />

              <img
                src="/images/img/truck.png"
                alt="Removal truck"
                loading="lazy"
                className="absolute inset-0 z-10 h-full w-full object-contain"
              />

            </div>

            <h3 className="mt-5 text-lg font-bold sm:text-xl">
              Fully Insured Goods in Transit
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-gray-600">
              Enjoy complete peace of mind knowing your items
              are protected throughout the move.
            </p>

          </div>

          {/* CARD 2: COURIER */}
          <div className="min-w-0 rounded-xl border border-gray-300 bg-white p-4 sm:p-5">

            <div className="relative h-48 overflow-hidden rounded-lg bg-blue-50 sm:h-56">

              <img
                src="/images/img/courier.png"
                alt="Courier holding a box"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-contain"
              />

            </div>

            <h3 className="mt-5 text-lg font-bold sm:text-xl">
              Professional, Polite, and Punctual
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-gray-600">
              Our experienced team delivers a courteous,
              timely, and hassle-free service every time.
            </p>

          </div>

          {/* CARD 3: FLOATING NOTIFICATION CARDS */}
          <div className="min-w-0 rounded-xl border border-gray-300 bg-white p-4 sm:p-5">

            <div className="relative h-56 overflow-hidden sm:h-60">

              {/* FIRST GROUP: OFFICE RELOCATIONS */}

              {/* Back notification */}
              <div className="absolute right-1 top-10 z-0 w-[84%] rotate-[-5deg] rounded-xl border border-gray-100 bg-white px-3 py-3 opacity-60 shadow-lg">

                <div className="flex items-center gap-2">

                  <img
                    src="/images/img/002.png"
                    alt="Profile"
                    className="h-9 w-9 shrink-0 rounded-full object-cover"
                  />

                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold text-gray-800">
                      Home Relocations
                    </p>

                    <p className="text-[10px] text-gray-400">
                      Loughborough
                    </p>
                  </div>

                  <span className="text-[10px] text-gray-500">
                    Premium
                  </span>

                </div>
              </div>

              {/* Front notification */}
              <div className="absolute right-1 top-3 z-10 w-[88%] rotate-[1deg] rounded-xl border border-gray-100 bg-white px-3 py-3 shadow-xl">

                <div className="flex items-center gap-2">

                  <img
                    src="/images/img/01.png"
                    alt="Office relocation profile"
                    className="h-9 w-9 shrink-0 rounded-full object-cover"
                  />

                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold text-gray-900">
                      Office Relocations
                    </p>

                    <p className="text-[10px] text-gray-400">
                      Hathern
                    </p>
                  </div>

                  <span className="text-[10px] text-gray-500">
                    Premium
                  </span>

                </div>
              </div>

              {/* LAST WEEK LABEL */}
              <p className="absolute left-3 top-[112px] z-20 text-[11px] text-gray-500">
                Last week
              </p>

              {/* SECOND GROUP: PACKING */}

              {/* Back notification */}
              <div className="absolute right-1 top-[174px] z-0 w-[84%] rotate-[-4deg] rounded-xl border border-gray-100 bg-white px-3 py-3 opacity-60 shadow-lg">

                <div className="flex items-center gap-2">

                  <img
                    src="/images/img/01.png"
                    alt="Profile"
                    className="h-9 w-9 shrink-0 rounded-full object-cover"
                  />

                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold text-gray-800">
                      Home Delivery
                    </p>

                    <p className="text-[10px] text-gray-400">
                      Loughborough
                    </p>
                  </div>

                  <span className="text-[10px] text-gray-500">
                    Premium
                  </span>

                </div>
              </div>

              {/* Front notification */}
              <div className="absolute right-1 top-[145px] z-10 w-[88%] rotate-[1deg] rounded-xl border border-gray-100 bg-white px-3 py-3 shadow-xl">

                <div className="flex items-center gap-2">

                  <img
                    src="/images/img/002.png"
                    alt="Packing profile"
                    className="h-9 w-9 shrink-0 rounded-full object-cover"
                  />

                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold text-gray-900">
                      Packing
                    </p>

                    <p className="text-[10px] text-gray-400">
                      Barrow upon Soar
                    </p>
                  </div>

                  <span className="text-[10px] text-gray-500">
                    Premium
                  </span>

                </div>
              </div>

            </div>

            <h3 className="mt-5 text-lg font-bold sm:text-xl">
              Affordable and Flexible Options
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-gray-600">
              Choose a plan that fits your schedule and budget
              without compromising on quality.
            </p>

          </div>

        </div>

        {/* SECOND ROW */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

          {/* CARD 4: SHOP */}
          <div className="min-w-0 overflow-hidden rounded-xl border border-gray-300 bg-white">

            <img
              src="/images/img/Shop.png"
              alt="Moving boxes"
              loading="lazy"
              className="h-48 w-full object-cover sm:h-56"
            />

            <div className="p-4 sm:p-5">

              <h3 className="text-lg font-bold sm:text-xl">
                Your Belongings Handled with Care
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-gray-600">
                We treat your possessions as if they were our own,
                ensuring safe transport at every stage.
              </p>

            </div>
          </div>

          {/* CARD 5: MAP */}
          <div className="min-w-0 overflow-hidden rounded-xl border border-gray-300 bg-white">

            <img
              src="/images/img/map.png"
              alt="UK-wide removal services"
              loading="lazy"
              className="h-48 w-full object-cover sm:h-56"
            />

            <div className="p-4 sm:p-5">

              <h3 className="text-lg font-bold sm:text-xl">
                Based in Loughborough, Operating UK-Wide
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-gray-600">
                Local expertise with national reach wherever
                you're moving, we've got you covered.
              </p>

            </div>
          </div>

        </div>

      </div>

    </section>
  );
}

export default WhyChooseUs;

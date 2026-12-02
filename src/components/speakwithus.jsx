
function SpeakWithUs() {
  return (
    <section className="bg-white px-6 py-16">

      <div className="mx-auto max-w-6xl">

        {/* Heading */}
        <div className="mb-20 text-center">
          <h2 className="text-3xl font-normal leading-tight text-gray-900 md:text-4xl">
            Speak with our experienced
            <br />
            team at <span className="text-blue-600">Fokoremovals</span>
          </h2>

          <p className="mt-3 text-sm text-gray-600">
            We are available 24/7, we work round the clock.
          </p>

          <p className="mt-1 text-sm text-gray-600">
            Your Request, We Answer
          </p>
        </div>

        {/* Text and 24/7 Graphic */}
        <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2">

          {/* Left Text */}
          <div className="space-y-10">

            <p className="text-base leading-7 text-gray-600">
              Our friendly, knowledgeable staff are here to answer your
              questions, plan your move, and make sure everything runs
              smoothly. Whether you're relocating your home or business,
              we'll guide you through every step and tailor our services to
              your needs.
            </p>

            <div>
              <h3 className="mb-1 font-bold text-gray-900">
                Exceptional Service Quality:
              </h3>

              <p className="text-base leading-7 text-gray-600">
                We combine professional handling, punctual arrivals, and
                flexible options to deliver smooth, stress-free moves every
                time.
              </p>
            </div>

            <div>
              <h3 className="mb-1 font-bold text-gray-900">
                Outstanding Customer Care:
              </h3>

              <p className="text-base leading-7 text-gray-600">
                Our responsive, friendly team listens, advises, and keeps you
                updated at every stage to ensure your complete satisfaction.
              </p>
            </div>

          </div>

          {/* Right 24/7 Graphic */}
          <div className="flex justify-center">
            <div className="relative flex h-80 w-80 items-center justify-center rounded-full border-[18px] border-blue-600 bg-blue-600 shadow-lg md:h-96 md:w-96">

              <div className="flex h-[88%] w-[88%] flex-col items-center justify-center rounded-full border-[8px] border-white text-white">

                <span className="text-7xl font-bold leading-none md:text-8xl">
                  24/7
                </span>

                <span className="mt-2 text-2xl font-light tracking-widest">
                  HOURS
                </span>

                <span className="mt-1 text-4xl font-bold tracking-widest">
                  SERVICE
                </span>

              </div>

              <div className="absolute -top-8 right-16 rotate-45 text-7xl font-bold text-blue-600">
                ➤
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default SpeakWithUs;

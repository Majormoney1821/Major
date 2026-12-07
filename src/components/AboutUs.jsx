
import { Link } from 'react-router-dom';

function AboutUs() {
  return (
    <section className="bg-blue-600 px-4 py-14 text-white sm:px-6 sm:py-16 md:py-20">

      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-9 sm:gap-12 md:grid-cols-2">

        {/* LEFT SIDE */}
        <div>

          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-blue-100 sm:text-sm">
            Get to Know Us
          </p>

          <h2 className="mb-5 text-3xl font-bold leading-tight sm:text-4xl md:mb-6 md:text-5xl">
            About Foko Removals
          </h2>

          <p className="mb-5 text-base leading-relaxed text-blue-50 sm:mb-6 sm:text-lg">
            Foko Removals is a reliable removal company based
            in Loughborough, providing professional man and van
            and removal services across the UK.
          </p>

          <p className="mb-7 text-sm leading-relaxed text-blue-100 sm:mb-8 sm:text-base">
            We understand that moving can be stressful.
            That's why we focus on providing a simple,
            safe and hassle-free moving experience.
            Our goal is to handle your belongings with care
            and make every move easier.
          </p>

          <Link
            to="/contact"
            className="inline-block rounded-full bg-white px-7 py-3 text-sm font-bold text-blue-600 transition hover:bg-blue-50 sm:px-8 sm:text-base"
          >
            Contact Us
          </Link>

        </div>

        {/* RIGHT SIDE */}
        <div className="relative w-full min-w-0">

          <div className="overflow-hidden rounded-2xl shadow-2xl">

            <img
              src="/images/img/newabout.png"
              alt="Foko Removals van"
              loading="lazy"
              className="h-[260px] w-full object-cover object-center sm:h-[350px] md:h-[400px] lg:h-[420px]"
            />

          </div>

        </div>

      </div>

    </section>
  );
}

export default AboutUs;

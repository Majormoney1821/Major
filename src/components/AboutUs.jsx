
import { Link } from 'react-router-dom';

function AboutUs() {
  return (
    <section className="bg-blue-600 px-6 py-20 text-white">

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 md:grid-cols-2">

        {/* LEFT SIDE */}
        <div>

          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-blue-100">
            Get to Know Us
          </p>

          <h2 className="mb-6 text-4xl font-bold leading-tight md:text-5xl">
            About Foko Removals
          </h2>

          <p className="mb-6 text-lg leading-relaxed text-blue-50">
            Foko Removals is a reliable removal company based
            in Loughborough, providing professional man and van
            and removal services across the UK.
          </p>

          <p className="mb-8 leading-relaxed text-blue-100">
            We understand that moving can be stressful.
            That's why we focus on providing a simple,
            safe and hassle-free moving experience.
            Our goal is to handle your belongings with care
            and make every move easier.
          </p>

          <Link
            to="/contact"
            className="inline-block rounded-full bg-white px-8 py-3 font-bold text-blue-600 transition hover:bg-blue-50"
          >
            Contact Us
          </Link>

        </div>

        {/* RIGHT SIDE */}
        <div className="relative">

          <div className="overflow-hidden rounded-2xl shadow-2xl">

            <img
              src="/images/img/newabout.png"
              alt="Foko Removals van"
              className="h-\[350px\] w-full object-cover md:h-\[420px\]"
            />

          </div>

        </div>

      </div>

    </section>
  );
}

export default AboutUs;

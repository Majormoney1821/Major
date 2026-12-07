
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faPhone,
  faEnvelope,
  faLocationDot
} from '@fortawesome/free-solid-svg-icons';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';

function GetQuoteToday() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you! Your message has been submitted.');
  };

  return (
    <section className="bg-blue-600 px-4 py-12 sm:px-6 sm:py-16 md:px-10">
      
      {/* SECTION HEADING */}
      <div className="mb-8 text-center text-white sm:mb-10">
        <h2 className="text-2xl font-bold sm:text-3xl md:text-4xl">
          Get a Free Quote Today
        </h2>

        <p className="mt-2 text-sm sm:text-base">
          Ready to move?
        </p>
      </div>

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 rounded-2xl bg-white p-4 sm:p-6 md:grid-cols-2 md:gap-10 md:p-10 lg:p-12">

        {/* LEFT CONTACT DETAILS */}
        <div className="flex flex-col justify-center gap-7 py-4 sm:gap-10 sm:py-6">

          <div className="flex items-center gap-3 sm:gap-4">
            <FontAwesomeIcon
              icon={faPhone}
              className="shrink-0 text-xl text-blue-600 sm:text-2xl"
            />

            <FontAwesomeIcon
              icon={faWhatsapp}
              className="shrink-0 text-2xl text-green-500 sm:text-3xl"
            />

            <p className="break-words text-sm font-semibold text-gray-800 sm:text-base">
              07920021955
            </p>
          </div>

          <div className="flex items-center gap-4">
            <FontAwesomeIcon
              icon={faEnvelope}
              className="shrink-0 text-xl text-blue-600 sm:text-2xl"
            />

            <p className="break-all text-sm font-semibold text-gray-800 sm:text-base">
              Info@fokoremovals.co.uk
            </p>
          </div>

          <div className="flex items-start gap-4">
            <FontAwesomeIcon
              icon={faLocationDot}
              className="mt-1 shrink-0 text-xl text-blue-600 sm:text-2xl"
            />

            <p className="text-sm font-semibold leading-7 text-gray-800 sm:text-base">
              29 Middle Avenue,
              <br />
              Loughborough
              <br />
              LE11 5HZ
            </p>
          </div>

        </div>

        {/* RIGHT CONTACT FORM */}
        <div className="rounded-xl bg-slate-50 p-4 shadow-lg sm:rounded-2xl sm:p-6 md:p-8">

          <h3 className="mb-6 text-center text-xl font-bold text-gray-900 sm:mb-7 sm:text-2xl">
            Client Contact Form
          </h3>

          <form onSubmit={handleSubmit} className="space-y-5">

            <div>
              <label className="mb-2 block text-sm font-semibold sm:text-base">
                Name
              </label>

              <input
                type="text"
                placeholder="Enter your name"
                required
                className="w-full border-b border-gray-400 bg-transparent py-2 text-sm outline-none transition focus:border-blue-600 sm:text-base"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold sm:text-base">
                Email
              </label>

              <input
                type="email"
                placeholder="Enter your email"
                required
                className="w-full border-b border-gray-400 bg-transparent py-2 text-sm outline-none transition focus:border-blue-600 sm:text-base"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold sm:text-base">
                Phone Number
              </label>

              <input
                type="tel"
                placeholder="Enter your phone number"
                required
                className="w-full border-b border-gray-400 bg-transparent py-2 text-sm outline-none transition focus:border-blue-600 sm:text-base"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold sm:text-base">
                Address
              </label>

              <input
                type="text"
                placeholder="Enter your address"
                required
                className="w-full border-b border-gray-400 bg-transparent py-2 text-sm outline-none transition focus:border-blue-600 sm:text-base"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold sm:text-base">
                Message
              </label>

              <textarea
                rows="4"
                placeholder="Type your message..."
                required
                className="w-full resize-none border-b border-gray-400 bg-transparent py-2 text-sm outline-none transition focus:border-blue-600 sm:text-base"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-lg bg-blue-600 py-3 text-sm font-bold text-white transition hover:bg-blue-700 sm:text-base"
            >
              Send Message
            </button>

          </form>
        </div>

      </div>
    </section>
  );
}

export default GetQuoteToday;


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
    <section className="bg-blue-600 px-5 py-16 md:px-10">

      <div className="mb-10 text-center text-white">
        <h2 className="text-3xl font-bold md:text-4xl">
          Get a Free Quote Today
        </h2>
        <p className="mt-2">Ready to move?</p>
      </div>

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 rounded-2xl bg-white p-6 md:grid-cols-2 md:p-12">

        {/* LEFT CONTACT DETAILS */}
        <div className="flex flex-col justify-center gap-10">

          <div className="flex items-center gap-4">
            <FontAwesomeIcon
              icon={faPhone}
              className="text-2xl text-blue-600"
            />
            <FontAwesomeIcon
              icon={faWhatsapp}
              className="text-3xl text-green-500"
            />
            <p className="font-semibold text-gray-800">
              07920021955
            </p>
          </div>

          <div className="flex items-center gap-5">
            <FontAwesomeIcon
              icon={faEnvelope}
              className="text-2xl text-blue-600"
            />
            <p className="font-semibold text-gray-800">
              Info@fokoremovals.co.uk
            </p>
          </div>

          <div className="flex items-start gap-5">
            <FontAwesomeIcon
              icon={faLocationDot}
              className="mt-1 text-2xl text-blue-600"
            />
            <p className="font-semibold leading-7 text-gray-800">
              29 Middle Avenue,<br />
              Loughborough<br />
              LE11 5HZ
            </p>
          </div>

        </div>

        {/* RIGHT CONTACT FORM */}
        <div className="rounded-2xl bg-slate-50 p-6 shadow-lg md:p-8">

          <h3 className="mb-7 text-center text-2xl font-bold text-gray-900">
            Client Contact Form
          </h3>

          <form onSubmit={handleSubmit} className="space-y-5">

            <div>
              <label className="mb-2 block font-semibold">Name</label>
              <input
                type="text"
                placeholder="Enter your name"
                required
                className="w-full border-b border-gray-400 bg-transparent py-2 outline-none focus:border-blue-600"
              />
            </div>

            <div>
              <label className="mb-2 block font-semibold">Email</label>
              <input
                type="email"
                placeholder="Enter your email"
                required
                className="w-full border-b border-gray-400 bg-transparent py-2 outline-none focus:border-blue-600"
              />
            </div>

            <div>
              <label className="mb-2 block font-semibold">Phone Number</label>
              <input
                type="tel"
                placeholder="Enter your phone number"
                required
                className="w-full border-b border-gray-400 bg-transparent py-2 outline-none focus:border-blue-600"
              />
            </div>

            <div>
              <label className="mb-2 block font-semibold">Address</label>
              <input
                type="text"
                placeholder="Enter your address"
                required
                className="w-full border-b border-gray-400 bg-transparent py-2 outline-none focus:border-blue-600"
              />
            </div>

            <div>
              <label className="mb-2 block font-semibold">Message</label>
              <textarea
                rows="4"
                placeholder="Type your message..."
                required
                className="w-full resize-none border-b border-gray-400 bg-transparent py-2 outline-none focus:border-blue-600"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-lg bg-blue-600 py-3 font-bold text-white hover:bg-blue-700"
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

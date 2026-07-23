"use client";

export default function ContactForm() {
  return (
    <section id="contact" className="py-20 bg-blue-50">
      <div className="max-w-3xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center">
          Talk to Our Team
        </h2>

        <p className="text-center text-gray-600 mt-4">
          Fill out the form and we'll get back to you.
        </p>

        <form className="mt-10 bg-white shadow-lg rounded-2xl p-8 space-y-6">

          <input
            type="text"
            placeholder="Full Name"
            className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
          />

          <input
            type="email"
            placeholder="Email Address"
            className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
          />

          <input
            type="text"
            placeholder="Company Name"
            className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
          />

          <textarea
            rows="5"
            placeholder="Your Message"
            className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
          ></textarea>

          <button
            className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
          >
            Submit
          </button>

        </form>

      </div>
    </section>
  );
}
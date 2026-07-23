import Image from "next/image";

export default function Hero() {
  return (
    <section className="bg-gradient-to-br from-blue-50 to-white">
      <div className="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-12 items-center">

        {/* Left */}
        <div>

          <span className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold">
            Trusted by 500+ Enterprises
          </span>

          <h1 className="mt-6 text-5xl lg:text-6xl font-extrabold leading-tight text-gray-900">
            Accelerate Employee Growth with{" "}
            <span className="text-blue-600">
              Industry Leading Learning
            </span>
          </h1>

          <p className="mt-6 text-lg text-gray-600 leading-8">
            Empower your workforce with practical, industry-driven
            learning programs designed by experts. Upskill teams,
            improve productivity, and build future-ready talent.
          </p>

          <div className="flex gap-4 mt-8">
            <button className="bg-blue-600 text-white px-8 py-3 rounded-xl hover:bg-blue-700 transition">
              Explore Programs
            </button>

            <button className="border border-blue-600 text-blue-600 px-8 py-3 rounded-xl hover:bg-blue-50 transition">
              Contact Us
            </button>
          </div>

          <div className="grid grid-cols-3 gap-6 mt-12">

            <div>
              <h2 className="text-3xl font-bold text-blue-600">
                500+
              </h2>
              <p className="text-gray-500">
                Enterprise Clients
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-blue-600">
                2M+
              </h2>
              <p className="text-gray-500">
                Learners
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-blue-600">
                100+
              </h2>
              <p className="text-gray-500">
                Programs
              </p>
            </div>

          </div>

        </div>

        {/* Right */}

        <div className="flex justify-center">
          <Image
            src="/images/hero.jpg"
            alt="Enterprise Learning"
            width={600}
            height={500}
            className="rounded-3xl shadow-2xl"
          />
        </div>

      </div>
    </section>
  );
}
const programs = [
  {
    title: "Data Science",
    desc: "Industry-focused learning path with hands-on projects.",
  },
  {
    title: "Full Stack Development",
    desc: "Become a job-ready MERN Stack developer.",
  },
  {
    title: "AI & Machine Learning",
    desc: "Master AI tools and machine learning concepts.",
  },
];

export default function Programs() {
  return (
    <section id="programs" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center">
          Our Learning Programs
        </h2>

        <p className="text-center text-gray-500 mt-4">
          Choose programs tailored for enterprise growth.
        </p>

        <div className="grid md:grid-cols-3 gap-8 mt-12">

          {programs.map((program) => (
            <div
              key={program.title}
              className="bg-white border rounded-2xl p-8 shadow hover:shadow-xl transition"
            >
              <div className="w-14 h-14 rounded-xl bg-blue-100 flex items-center justify-center text-2xl">
                📘
              </div>

              <h3 className="text-2xl font-semibold mt-6">
                {program.title}
              </h3>

              <p className="text-gray-500 mt-4">
                {program.desc}
              </p>

              <button className="mt-6 bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700">
                Learn More
              </button>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}
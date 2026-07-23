const testimonials = [
  {
    name: "Rahul Sharma",
    role: "HR Manager",
    company: "Infosys",
    review:
      "Accredian helped our employees gain practical skills with an engaging learning experience.",
  },
  {
    name: "Sneha Verma",
    role: "L&D Lead",
    company: "TCS",
    review:
      "The programs are industry-relevant and easy to scale across teams.",
  },
  {
    name: "Amit Gupta",
    role: "Engineering Manager",
    company: "Accenture",
    review:
      "Our workforce productivity improved significantly after the training.",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center">
          What Our Clients Say
        </h2>

        <p className="text-center text-gray-500 mt-4">
          Hear from organizations that trust Accredian.
        </p>

        <div className="grid md:grid-cols-3 gap-8 mt-12">

          {testimonials.map((item) => (
            <div
              key={item.name}
              className="bg-white rounded-2xl p-8 shadow hover:shadow-lg transition"
            >
              <p className="text-gray-600 italic">
                "{item.review}"
              </p>

              <div className="mt-6">
                <h3 className="font-bold">{item.name}</h3>
                <p className="text-sm text-gray-500">
                  {item.role} • {item.company}
                </p>
              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}
import { Briefcase, Users, Award, Globe } from "lucide-react";

const features = [
  {
    icon: Briefcase,
    title: "Industry Aligned Programs",
    desc: "Programs designed with top industry experts to solve real business challenges.",
  },
  {
    icon: Users,
    title: "Expert Mentors",
    desc: "Learn directly from experienced professionals and domain specialists.",
  },
  {
    icon: Award,
    title: "Recognized Certifications",
    desc: "Industry-recognized certificates that add value to employee growth.",
  },
  {
    icon: Globe,
    title: "Global Learning",
    desc: "Access learning resources from anywhere with flexible online delivery.",
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center">
          Why Choose Accredian?
        </h2>

        <p className="text-center text-gray-500 mt-4 max-w-2xl mx-auto">
          Build a future-ready workforce with flexible, scalable,
          and industry-driven learning experiences.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-14">
          {features.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-md hover:shadow-xl transition p-8"
              >
                <Icon size={40} className="text-blue-600 mb-6" />

                <h3 className="text-xl font-semibold">
                  {item.title}
                </h3>

                <p className="text-gray-500 mt-4">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
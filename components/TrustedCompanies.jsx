import Image from "next/image";

const companies = [
  "/images/google.png",
  "/images/microsoft.png",
  "/images/amazon.png",
  "/images/tcs.png",
  "/images/infosys.png",
  "/images/accenture.png",
];

export default function TrustedCompanies() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center text-gray-900">
          Trusted by Leading Companies
        </h2>

        <p className="text-center text-gray-500 mt-4">
          Empowering organizations across industries with world-class learning.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 mt-14">
          {companies.map((logo, index) => (
            <div
              key={index}
              className="bg-gray-50 border rounded-xl p-6 flex items-center justify-center hover:shadow-lg transition"
            >
              <Image
                src={logo}
                alt="Company Logo"
                width={120}
                height={50}
                className="object-contain"
              />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
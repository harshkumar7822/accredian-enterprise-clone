export default function Stats() {
  const stats = [
    {
      number: "500+",
      title: "Enterprise Clients",
    },
    {
      number: "2M+",
      title: "Learners",
    },
    {
      number: "100+",
      title: "Programs",
    },
    {
      number: "95%",
      title: "Completion Rate",
    },
  ];

  return (
    <section className="bg-blue-600 py-16">

      <div className="max-w-7xl mx-auto px-6">

        <div className="grid md:grid-cols-4 gap-8">

          {stats.map((item) => (
            <div
              key={item.title}
              className="text-center text-white"
            >
              <h2 className="text-5xl font-bold">
                {item.number}
              </h2>

              <p className="mt-3 text-blue-100">
                {item.title}
              </p>
            </div>
          ))}

        </div>

      </div>

    </section>
  );
}
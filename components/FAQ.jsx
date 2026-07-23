const faqs = [
  {
    question: "What is Accredian Enterprise?",
    answer:
      "Accredian Enterprise provides industry-focused learning solutions for organizations.",
  },
  {
    question: "Are the programs online?",
    answer:
      "Yes, all programs are delivered online with flexible schedules.",
  },
  {
    question: "Do employees receive certificates?",
    answer:
      "Yes, learners receive industry-recognized certificates after completion.",
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="py-20 bg-white">
      <div className="max-w-5xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center">
          Frequently Asked Questions
        </h2>

        <div className="mt-12 space-y-6">
          {faqs.map((faq) => (
            <div
              key={faq.question}
              className="border rounded-xl p-6 shadow-sm"
            >
              <h3 className="text-xl font-semibold">
                {faq.question}
              </h3>

              <p className="text-gray-600 mt-3">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
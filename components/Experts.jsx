"use client";

import { useEffect, useState } from "react";

export default function Experts() {
  const [experts, setExperts] = useState([]);

  useEffect(() => {
    const fetchExperts = async () => {
      try {
        const res = await fetch("https://dummyjson.com/users?limit=6");
        const data = await res.json();
        setExperts(data.users);
      } catch (err) {
        console.error(err);
      }
    };

    fetchExperts();
  }, []);

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center">
          Meet Our Experts
        </h2>

        <p className="text-center text-gray-500 mt-3">
          Data fetched using DummyJSON API
        </p>

        <div className="grid md:grid-cols-3 gap-8 mt-12">
          {experts.map((expert) => (
            <div
              key={expert.id}
              className="bg-white rounded-2xl shadow-md p-6 text-center hover:shadow-xl transition"
            >
              <img
                src={expert.image}
                alt={expert.firstName}
                className="w-24 h-24 rounded-full mx-auto"
              />

              <h3 className="mt-4 text-xl font-semibold">
                {expert.firstName} {expert.lastName}
              </h3>

              <p className="text-gray-500">
                {expert.company?.title}
              </p>

              <p className="text-sm text-gray-400 mt-2">
                {expert.email}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
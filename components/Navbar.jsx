"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

        <Link
          href="/"
          className="text-3xl font-extrabold text-blue-600"
        >
          Accredian
        </Link>

        <nav className="hidden lg:flex gap-8 font-medium text-gray-700">
          <a href="#programs" className="hover:text-blue-600">Programs</a>
          <a href="#why" className="hover:text-blue-600">Why Us</a>
          <a href="#testimonials" className="hover:text-blue-600">Testimonials</a>
          <a href="#faq" className="hover:text-blue-600">FAQ</a>
          <a href="#contact" className="hover:text-blue-600">Contact</a>
        </nav>

        <div className="flex gap-3">

          <button className="hidden md:block border border-blue-600 px-5 py-2 rounded-xl text-blue-600 hover:bg-blue-50 transition">
            Login
          </button>

          <button className="bg-blue-600 text-white px-5 py-2 rounded-xl hover:bg-blue-700 transition">
            Get Started
          </button>

        </div>

      </div>
    </header>
  );
}
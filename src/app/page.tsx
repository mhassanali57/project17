import Link from "next/link";

export default function Page() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-pink-50 to-yellow-50 flex flex-col">
      
      {/* Navbar */}
      <nav className="bg-white/90 backdrop-blur-md shadow-md px-8 py-4 flex justify-between items-center sticky top-0 z-50">
        <h1 className="text-3xl font-extrabold text-blue-600">🌟 PAIB School</h1>
        <div className="space-x-8 text-lg">
          <Link href="/" className="hover:text-blue-600 transition">Home</Link>
          <Link href="/about" className="hover:text-blue-600 transition">About</Link>
          <Link href="/contact" className="hover:text-blue-600 transition">Contact</Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex-1 flex flex-col items-center justify-center text-center px-6 py-16 bg-gradient-to-r from-blue-200 via-pink-100 to-yellow-100">
        <h2 className="text-5xl md:text-6xl font-extrabold text-blue-700 mb-6 drop-shadow-lg">
          Welcome to PAIB School
        </h2>
        <p className="text-lg md:text-xl text-gray-700 max-w-2xl mb-8 leading-relaxed">
          Where <span className="font-semibold text-pink-600">learning</span> meets <span className="font-semibold text-yellow-600">creativity</span>.  
          We nurture bright minds with modern education, values, and opportunities.
        </p>
        <div className="space-x-4">
          <Link href="/about">
            <button className="px-6 py-3 rounded-full bg-gradient-to-r from-blue-500 to-pink-500 text-white font-semibold shadow-lg hover:scale-105 transition">
              Learn More
            </button>
          </Link>
          <Link href="/contact">
            <button className="px-6 py-3 rounded-full bg-white border border-blue-300 text-blue-600 font-semibold shadow hover:bg-blue-50 hover:scale-105 transition">
              Contact Us
            </button>
          </Link>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="grid md:grid-cols-3 gap-8 px-8 py-16 max-w-6xl mx-auto">
        <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl transition">
          <h3 className="text-2xl font-bold text-blue-600 mb-3">📘 Quality Education</h3>
          <p className="text-gray-600">
            Experienced teachers and modern methods to build a strong academic foundation.
          </p>
        </div>
        <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl transition">
          <h3 className="text-2xl font-bold text-pink-600 mb-3">⚽ Activities & Sports</h3>
          <p className="text-gray-600">
            Balanced growth with arts, sports, and cultural programs for every student.
          </p>
        </div>
        <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl transition">
          <h3 className="text-2xl font-bold text-yellow-600 mb-3">💻 Smart Learning</h3>
          <p className="text-gray-600">
            Digital classrooms and creative projects to prepare for the future.
          </p>
        </div>
      </section>

      {/* Call To Action */}
      <section className="bg-gradient-to-r from-blue-500 to-pink-500 text-white text-center py-16">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Join PAIB School Today!</h2>
        <p className="mb-6 text-lg">Admissions are now open for the new academic year 🎓</p>
        <Link href="/contact">
          <button className="px-8 py-4 rounded-full bg-white text-blue-600 font-semibold shadow-lg hover:scale-105 transition">
            Apply Now
          </button>
        </Link>
      </section>

      {/* Footer */}
      <footer className="bg-white/90 text-center p-4 text-gray-600 text-sm mt-6 shadow-inner">
        © {new Date().getFullYear()} PAIB School. All rights reserved.
      </footer>
    </div>
  );
}

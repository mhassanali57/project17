export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-yellow-100 to-pink-100 flex flex-col">
      <nav className="bg-white shadow-md p-4">
        <h1 className="text-2xl font-bold text-blue-600">About Our School</h1>
      </nav>

      <main className="flex-1 p-8 max-w-3xl mx-auto text-gray-800">
        <h2 className="text-3xl font-bold text-blue-700 mb-4">Building Bright Futures</h2>
        <p className="mb-4">
          Sunrise School is dedicated to providing high-quality education and
          a nurturing environment for students from Kindergarten to Grade 12.
        </p>
        <p className="mb-4">
          Our goal is to shape students into responsible, creative, and
          confident individuals who contribute positively to society.
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li>📘 Experienced and qualified teachers</li>
          <li>⚽ Sports, arts, and extracurricular activities</li>
          <li>💻 Modern classrooms with digital learning</li>
          <li>🌍 Focus on values, discipline, and creativity</li>
        </ul>
      </main>

      <footer className="bg-white text-center p-4 text-sm text-gray-600">
        Shaping Tomorrow’s Leaders 🌟
      </footer>
    </div>
  );
}

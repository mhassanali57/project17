export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-blue-100 to-yellow-100 flex flex-col">
      <nav className="bg-white shadow-md p-4">
        <h1 className="text-2xl font-bold text-blue-600">Contact Us</h1>
      </nav>

      <main className="flex-1 p-8 max-w-xl mx-auto text-gray-800">
        <h2 className="text-3xl font-bold text-blue-700 mb-4">Get in Touch</h2>
        <p className="mb-6">
          Have questions about admissions, curriculum, or school activities?  
          Fill out the form below and we’ll get back to you soon.
        </p>

        <form className="space-y-4">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-300"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-300"
          />
          <textarea
            placeholder="Your Message"
            rows={4}
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-300"
          />
          <button
            type="submit"
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-pink-400 text-white font-medium hover:opacity-90 shadow-lg"
          >
            Send Message
          </button>
        </form>
      </main>

      <footer className="bg-white text-center p-4 text-sm text-gray-600">
        Sunrise School | Education for a Brighter Future 🌈
      </footer>
    </div>
  );
}

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-r from-green-400 to-blue-500 flex flex-col items-center justify-center text-white text-center">
      <h1 className="text-5xl font-extrabold mb-4">Hello, World! 🌍</h1>
      <p className="text-xl mb-6">
        This is another example of a simple and beautiful homepage.
      </p>
      <div className="flex gap-4">
        <a
          href="/about"
          className="px-6 py-2 bg-white text-green-600 rounded-lg font-semibold hover:bg-gray-200"
        >
          About
        </a>
        <a
          href="/contact"
          className="px-6 py-2 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-200"
        >
          Contact
        </a>
      </div>
    </main>
  );
}

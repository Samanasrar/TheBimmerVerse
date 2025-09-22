export default function Contact() {
  return (
    <section id="contact" className="py-16 bg-gray-100">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-10">
        Get in Touch
      </h2>
      <form className="max-w-3xl mx-auto bg-white shadow-lg rounded-2xl p-8 space-y-6">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <textarea
          rows="4"
          placeholder="Your Message"
          className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
        >
          Send Message
        </button>
      </form>
    </section>
  );
}

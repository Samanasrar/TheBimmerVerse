export default function Welcome() {
  return (
    <section
      id="welcome"
      className="relative h-screen flex items-center justify-center text-center text-white"
      style={{
        backgroundImage: "url('/images/bg2.jpg')", // 👈 Your image path
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Dark overlay for readability */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Content */}
      <div className="relative z-10 max-w-2xl px-6">
        
        <p className="text-lg md:text-xl mb-8">
           BMW, or <strong>Bayerische Motoren Werke</strong>, is more than just a car manufacturer—it’s a
                legacy of precision, performance, and passion. Founded in 1916, BMW has evolved
                from producing aircraft engines to becoming a global icon in luxury and high-performance
                    automobiles.
        </p>
        <a
          href="#models"
          className="bg-blue-500 text-white px-6 py-3 rounded-lg text-lg hover:bg-blue-600 transition"
        >
          Discover Models
        </a>
      </div>
    </section>
  );
}

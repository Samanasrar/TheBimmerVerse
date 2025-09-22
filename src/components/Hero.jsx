export default function Hero() {
  return (
    <section
      className="relative h-screen bg-cover bg-center flex items-center justify-center text-center"
      style={{ backgroundImage: "url('/images/bg.jpg')" }}
    >
      <div className="absolute inset-0 bg-black/50"></div>
      <div className="relative z-10 text-white px-4">
        <h1 className="text-4xl md:text-6xl font-bold mb-4 text-white">
          Welcome to  T<span className="text-blue-500">he</span>B
          <span className="text-blue-500">immer</span>V
          <span className="text-blue-500">erse</span>
        </h1>
        <p className="text-lg md:text-2xl max-w-2xl mx-auto">
          Where legacy meets innovation — discover BMW’s performance, design,
          and driving passion.
        </p>
      </div>
    </section>
  );
}

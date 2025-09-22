export default function SpecsTable() {
const specs = [
  { model: "BMW 3.0 CSL", engine: "3.0L I6", power: "180–206 hp", years: "1972–1975" },
  { model: "BMW M3 (E30)", engine: "2.3L I4", power: "192 hp", years: "1985–1992" },
  { model: "BMW 8 Series (E31)", engine: "5.0L M70 V12", power: "300 hp", years: "1990–1999" },
  { model: "BMW M5 (E39)", engine: "4.9L V8", power: "394 hp", years: "1998–2003" },
  { model: "BMW X5 (E53)", engine: "3.0L M54 Inline-6 / 4.4L V8", power: "225–286 hp", years: "1999–2006" },
  { model: "BMW M4 Competition", engine: "3.0L I6 Twin-Turbo", power: "503 hp", years: "2021–Present" }
];


  return (
    <section id="specs" className="py-16 bg-white">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-10">
        BMW Specs Comparison
      </h2>
      <div className="overflow-x-auto max-w-5xl mx-auto px-4">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100 text-left">
              <th className="p-4 border">Model</th>
              <th className="p-4 border">Engine</th>
              <th className="p-4 border">Power</th>
              <th className="p-4 border">Production Years</th>
            </tr>
          </thead>
          <tbody>
            {specs.map((car, i) => (
              <tr
                key={i}
                className="hover:bg-gray-50 transition-colors"
              >
                <td className="p-4 border">{car.model}</td>
                <td className="p-4 border">{car.engine}</td>
                <td className="p-4 border">{car.power}</td>
                <td className="p-4 border">{car.years}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

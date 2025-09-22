import { Card, CardBody, CardFooter, Image } from "@heroui/react";
import { motion } from "framer-motion";

const models = [
  {
    name: "BMW M3 (E30)",
    img: "/images/m3.jpg",
    desc: "The original M3, known for its track-ready performance and lightweight design.",
    link: "https://en.wikipedia.org/wiki/BMW_M3",
  },
  {
    name: "BMW M4 Competition",
    img: "/images/m4.jpg",
    desc: "Aggressive styling and track-ready dynamics in a modern coupe.",
    link: "https://en.wikipedia.org/wiki/BMW_M4",
  },
  {
    name: "BMW M5 (E39)",
    img: "/images/m5.jpg",
    desc: "Legendary sedan with a 4.9L V8, thrilling power, and timeless design.",
    link: "https://en.wikipedia.org/wiki/BMW_5_Series_(E39)",
  },
];

export default function Models() {
  return (
    <section id="models" className="py-16 bg-gray-100">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-10">
        Legendary BMW Models
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto px-4">
        {models.map((car, index) => (
          <motion.div
            key={car.name}
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Card
              shadow="lg"
              radius="lg"
              className="flex flex-col h-full border border-gray-200 shadow-md hover:shadow-xl transition-shadow duration-300"
            >
              <CardBody className="overflow-hidden p-0">
                <div className="overflow-hidden rounded-t-lg">
                  <Image
                    src={car.img}
                    alt={car.name}
                    removeWrapper
                    className="w-full h-65 object-cover transform transition-transform duration-500 hover:scale-110"
                  />
                </div>
              </CardBody>
              <CardFooter className="flex flex-col flex-grow items-start gap-3 p-6">
                <h3 className="text-xl font-semibold">{car.name}</h3>
                <p className="text-gray-600 flex-grow">{car.desc}</p>
                <a
                  href={car.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto inline-block bg-blue-500 text-white py-2 px-4 rounded-lg hover:bg-blue-600 transition"
                >
                  Read More
                </a>
              </CardFooter>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

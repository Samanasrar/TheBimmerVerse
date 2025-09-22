import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Welcome from "./components/Welcome";
import Models from "./components/Models";
import SpecsTable from "./components/SpecsTable";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="font-sans">
      <Navbar />
      <Hero />
      <Welcome />
      <Models />
      <SpecsTable />
      <Contact />
      <Footer />
    </div>
  );
}

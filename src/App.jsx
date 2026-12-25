
import Header from "./Components/Header";
import Hero from "./Components/Hero";
import Program from "./Components/Program";
import Project from "./Components/Project";
import CTA from "./Components/CTA";
import Footer from "./Components/Footer";

function App() {
  return (
    <>
      <Header />

      <main>
        <Hero />
        <Program />
        <Project />

        <CTA
          title="Construisez votre première page React."
          text="Un brief, cinq jours, un projet livré."
          email="contact@najm-digital.ma"
        />
      </main>

      <Footer />
    </>
  );
}

export default App;

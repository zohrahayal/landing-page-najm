
import SectionTitle from "./SectionTitle";

function Project() {
  const features = [
    "Vite + React",
    "JSX & Props",
    "CSS responsive",
    "Livraison GitHub"
  ];

  return (
    <section id="projet" className="bg-[#233D2D] px-6 py-24 md:px-16">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-12 md:flex-row">

        <div className="flex-1">
          <SectionTitle
            kicker="Projet du sprint 02"
            title="Une landing page en React."
            text="Pendant ce sprint, vous allez construire une page web moderne, responsive et organisée avec des composants réutilisables."
            dark={true}
          />

          <div className="flex flex-wrap gap-3">
            {features.map((feature) => (
              <span
                key={feature}
                className="rounded-full border border-white/20 px-4 py-2 text-sm text-white"
              >
                {feature}
              </span>
            ))}
          </div>
        </div>

        <div className="w-full flex-1 rounded-2xl bg-[#202820] p-6 shadow-xl">
          <div className="mb-6 flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-red-400"></span>
            <span className="h-3 w-3 rounded-full bg-yellow-400"></span>
            <span className="h-3 w-3 rounded-full bg-green-400"></span>
            <span className="ml-3 text-sm text-gray-400">App.jsx</span>
          </div>

          <pre className="overflow-x-auto text-sm leading-8 text-[#B9E8FA]">
            <code>{`function App() {
  return (
    <>
      <Header />
      <Hero />
      <Program />
      <Project />
      <CTA />
    </>
  );
}

export default App;`}</code>
          </pre>
        </div>

      </div>
    </section>
  );
}

export default Project;

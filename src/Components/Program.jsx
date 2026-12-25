
import program from "../data/program";
import SectionTitle from "./SectionTitle";
import FeatureCard from "./FeatureCard";

function Program() {
  return (
    <section id="programme" className="bg-white px-6 py-24 md:px-16">

      <div className="mx-auto max-w-6xl">

        <SectionTitle
          kicker="Le programme"
          title="Apprendre, pratiquer, livrer."
          text="Trois temps forts, un même objectif : rendre chaque étudiant autonome."
        />

        <div className="flex flex-col gap-6 md:flex-row">
          {program.map((item) => (
            <FeatureCard
              key={item.id}
              number={item.number}
              title={item.title}
              description={item.description}
            />
          ))}
        </div>

      </div>
    </section>
  );
}

export default Program;

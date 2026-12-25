
function Hero() {
  return (
    <section className="min-h-screen bg-[#F7F8F5] px-6 py-20 md:px-16">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-12 md:flex-row">

        <div className="flex flex-col items-start md:w-1/2">

          <p className="mb-5 rounded-full bg-[#B9E8FA] px-4 py-2 text-sm font-semibold text-[#233D2D]">
            FORMATION WEB · 2026–2027
          </p>

          <h1 className="text-5xl font-bold leading-tight text-[#233D2D] md:text-6xl">
            Une semaine.
            <br />
            Un sprint.
            <br />
            Un projet.
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-8 text-[#5D695F]">
            Apprenez, pratiquez et développez vos compétences
            avec une expérience pratique en React.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#programme"
              className="rounded-full bg-[#65A30D] px-6 py-3 font-semibold text-white hover:bg-[#233D2D]"
            >
              Découvrir le programme
            </a>

            <a
              href="#projet"
              className="rounded-full border border-[#233D2D] px-6 py-3 font-semibold text-[#233D2D] hover:bg-[#233D2D] hover:text-white"
            >
              Voir le projet React
            </a>
          </div>
        </div>

        <div className="flex w-full flex-col gap-4 md:w-1/2">

          <div className="flex items-center justify-between rounded-2xl bg-white p-6 shadow-sm">
            <span className="text-[#5D695F]">Sprints</span>
            <strong className="text-4xl text-[#65A30D]">07</strong>
          </div>

          <div className="flex items-center justify-between rounded-2xl bg-white p-6 shadow-sm">
            <span className="text-[#5D695F]">Jours / sprint</span>
            <strong className="text-4xl text-[#65A30D]">05</strong>
          </div>

          <div className="flex items-center justify-between rounded-2xl bg-white p-6 shadow-sm">
            <span className="text-[#5D695F]">Groupes</span>
            <strong className="text-4xl text-[#65A30D]">02</strong>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;

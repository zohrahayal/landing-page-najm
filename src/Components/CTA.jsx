
function CTA({ title, text, email }) {
  return (
    <section
      id="contact"
      className="bg-[#B9E8FA] px-6 py-20 md:px-16"
    >
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-8 text-center md:flex-row md:text-left">

        <div>
          <h2 className="max-w-xl text-3xl font-bold text-[#233D2D] md:text-4xl">
            {title}
          </h2>

          <p className="mt-4 text-[#5D695F]">
            {text}
          </p>
        </div>

        <a
          href={`mailto:${email}`}
          className="shrink-0 rounded-full bg-[#233D2D] px-7 py-4 font-semibold text-white transition hover:bg-[#65A30D]"
        >
          Rejoindre la formation
        </a>

      </div>
    </section>
  );
}

export default CTA;

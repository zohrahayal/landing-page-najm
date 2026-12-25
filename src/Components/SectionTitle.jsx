
function SectionTitle({ kicker, title, text, dark = false }) {
  return (
    <div className="mb-12">
      <p className={`mb-3 text-sm font-bold uppercase tracking-widest ${
        dark ? "text-[#B9E8FA]" : "text-[#65A30D]"
      }`}>
        {kicker}
      </p>

      <h2 className={`text-3xl font-bold md:text-4xl ${
        dark ? "text-white" : "text-[#233D2D]"
      }`}>
        {title}
      </h2>

      <p className={`mt-4 max-w-2xl leading-7 ${
        dark ? "text-gray-300" : "text-[#5D695F]"
      }`}>
        {text}
      </p>
    </div>
  );
}

export default SectionTitle;

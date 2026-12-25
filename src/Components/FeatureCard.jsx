
function FeatureCard({ number, title, description }) {
  return (
    <article className="flex flex-1 flex-col rounded-2xl border border-gray-200 bg-white p-8 transition hover:-translate-y-2 hover:shadow-lg">

      <span className="mb-8 text-4xl font-bold text-[#65A30D]">
        {number}
      </span>

      <h3 className="mb-3 text-2xl font-bold text-[#233D2D]">
        {title}
      </h3>

      <p className="leading-7 text-[#5D695F]">
        {description}
      </p>

    </article>
  );
}

export default FeatureCard;

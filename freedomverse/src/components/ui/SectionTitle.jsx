export default function SectionTitle({ eyebrow, title, text }) {
  return (
    <div className="mb-12 max-w-3xl">
      {eyebrow && (
        <div className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-saffron">
          {eyebrow}
        </div>
      )}
      <h2 className="text-4xl leading-tight md:text-6xl">{title}</h2>
      {text && <p className="mt-5 text-base leading-8 text-white/55 md:text-lg">{text}</p>}
    </div>
  );
}
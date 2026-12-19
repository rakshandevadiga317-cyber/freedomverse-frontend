import { freedomFighters } from "../../data/freedomFighters";
import SectionTitle from "../ui/SectionTitle";
import PersonCard from "../ui/PersonCard";

export default function Tribute() {
  return (
    <div>
      <section className="paper-texture bg-paper px-5 py-28 text-ink">
        <div className="mx-auto max-w-5xl text-center">
          <div className="text-xs uppercase tracking-[.35em] text-sepia">Remember · Learn · Preserve</div>
          <h1 className="mt-6 text-6xl md:text-8xl">A tribute to those who shaped our freedom.</h1>
          <p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-black/60">
            Their stories belong not only to history books, but to the memory of every generation that came after them.
          </p>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 py-20">
        <SectionTitle eyebrow="Their memory" title="Remember the people." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {freedomFighters.map((person) => <PersonCard key={person.id} person={person} />)}
        </div>
      </section>
    </div>
  );
}
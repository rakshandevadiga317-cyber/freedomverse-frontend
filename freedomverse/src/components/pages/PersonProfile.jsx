import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { freedomFighters } from "../../data/freedomFighters";
import { events } from "../../data/events";

export default function PersonProfile() {
  const { id } = useParams();
  const person = freedomFighters.find((p) => p.id === id);

  if (!person) {
    return <div className="mx-auto max-w-4xl px-5 py-24"><h1 className="text-5xl">Hero not found</h1></div>;
  }

  const related = events.filter((e) => e.people.includes(person.id));

  return (
    <article>
      <section className="border-b border-white/10">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 lg:grid-cols-[.8fr_1.2fr] lg:items-end">
          <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/5">
            <img src={person.image} alt={person.name} className="aspect-[4/5] w-full object-cover grayscale" />
          </div>
          <div>
            <Link to="/tribute" className="mb-10 inline-flex items-center gap-2 text-sm text-white/45 hover:text-white">
              <ArrowLeft size={16} /> All people
            </Link>
            <div className="text-xs uppercase tracking-[.3em] text-saffron">{person.years} · {person.region}</div>
            <h1 className="mt-4 text-6xl md:text-8xl">{person.name}</h1>
            <p className="mt-5 text-xl text-white/55">{person.title}</p>
            <div className="mt-8 flex flex-wrap gap-2">
              <span className="rounded-full border border-white/10 px-4 py-2 text-xs text-white/60">{person.movement}</span>
              <span className="rounded-full border border-white/10 px-4 py-2 text-xs text-white/60">{person.role}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-20">
        <div className="space-y-14">
          <StoryBlock title="Their story" text={person.summary} />
          <StoryBlock title="Contribution" text={person.contribution} />
          <div className="border-l-2 border-saffron pl-6">
            <div className="text-xs uppercase tracking-[.25em] text-saffron">Their sacrifice</div>
            <p className="mt-4 text-2xl leading-10 text-white/80">{person.sacrifice}</p>
          </div>
          <StoryBlock title="Legacy" text={person.legacy} />
          <div>
            <div className="text-xs uppercase tracking-[.25em] text-saffron">Related events</div>
            <div className="mt-5 grid gap-3">
              {related.map((event) => (
                <div key={event.id} className="rounded-2xl border border-white/10 p-5">
                  <div className="text-sm text-saffron">{event.year}</div>
                  <div className="mt-1 font-display text-2xl">{event.title}</div>
                  <div className="mt-2 text-sm text-white/45">{event.location}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-3xl bg-paper p-8 text-ink">
            <div className="text-xs uppercase tracking-[.25em] text-sepia">Tribute to their memory</div>
            <p className="mt-5 font-display text-3xl leading-tight">
              We remember {person.name} for the contribution and sacrifice documented in India's freedom struggle.
            </p>
          </div>
          <div>
            <div className="text-xs uppercase tracking-[.25em] text-white/35">Sources</div>
            <ul className="mt-4 space-y-2 text-sm text-white/50">
              {person.sources.map((s) => <li key={s}>• {s}</li>)}
            </ul>
          </div>
        </div>
      </section>
    </article>
  );
}

function StoryBlock({ title, text }) {
  return (
    <section>
      <h2 className="text-4xl">{title}</h2>
      <p className="mt-5 text-lg leading-9 text-white/60">{text}</p>
    </section>
  );
}
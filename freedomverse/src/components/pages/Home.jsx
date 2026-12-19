import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, BookOpen, Map, Users } from "lucide-react";
import { Link } from "react-router-dom";
import { freedomFighters } from "../../data/freedomFighters";
import { events } from "../../data/events";
import SectionTitle from "../ui/SectionTitle";
import PersonCard from "../ui/PersonCard";

export default function Home() {
  return (
    <div>
      <section className="relative flex min-h-[88vh] items-center overflow-hidden hero-grid">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_65%_40%,rgba(231,138,47,.13),transparent_30%)]" />
        <div className="relative mx-auto w-full max-w-7xl px-5 py-4">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8 }}>
            <p className="mb-1  text-xs uppercase tracking-[0.35em] text-saffron">An interactive digital museum</p>
            <h1 className="max-w-5xl text-6xl leading-[.95] md:text-8xl lg:text-[9rem]">
              India's
              <br />
              <span className="text-white/35">struggle</span>
              <br />
              for freedom.
            </h1>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link to="/journey" className="inline-flex items-center gap-3 rounded-full bg-saffron px-6 py-3 font-semibold text-ink transition hover:scale-[1.02]">
                Begin the journey <ArrowRight size={18} />
              </Link>
              
            </div>
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24">
        <SectionTitle
          eyebrow="Why FreedomVerse"
          title="History is more than a list of dates."
          text="Explore the people, places, movements and sacrifices that shaped India's road to independence."
        />
        <div className="grid gap-4 md:grid-cols-3">
          {[
            [Users, "The People", "Discover freedom fighters from across regions, movements and generations."],
            [Map, "The Places", "Trace important events across the geography of India's freedom struggle."],
            [BookOpen, "The Stories", "Go beyond dates and learn the context, contribution and legacy behind each chapter."]
          ].map(([Icon, title, text]) => (
            <div key={title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-7">
              <Icon className="text-saffron" />
              <h3 className="mt-8 text-2xl">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-white/50">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-white/10 bg-white/[0.02]">
        <div className="mx-auto max-w-7xl px-5 py-24">
          <SectionTitle
            eyebrow="Remember them"
            title="The people behind the history."
            text="A growing collection of profiles designed to preserve stories of courage, resistance and sacrifice."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {freedomFighters.slice(0, 4).map((person) => <PersonCard key={person.id} person={person} />)}
          </div>
          <Link to="/tribute" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-saffron">
            Explore all heroes <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24">
        <SectionTitle eyebrow="The journey" title="From 1857 to 1947." />
        <div className="grid gap-3">
          {events.map((event) => (
            <div
              to="/timeline"
              key={event.id}
              className="group grid grid-cols-[80px_1fr] gap-5 border-b border-white/10 py-6 md:grid-cols-[120px_1fr_auto]"
            >
              <div className="font-display text-2xl text-saffron">{event.year}</div>
              <div>
                <h3 className="text-xl group-hover:text-saffron">{event.title}</h3>
                <p className="mt-1 text-sm text-white/45">{event.location}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="paper-texture bg-paper px-5 py-24 text-ink">
        <div className="mx-auto max-w-5xl text-center">
          <div className="text-xs uppercase tracking-[0.35em] text-sepia">A tribute</div>
          <h2 className="mt-5 text-5xl md:text-7xl">The freedom we live today was built by their courage.</h2>
          <p className="mx-auto mt-6 max-w-2xl leading-8 text-black/60">
            Remember their lives. Understand their choices. Preserve their stories.
          </p>
          <Link to="/tribute" className="mt-8 inline-flex rounded-full bg-ink px-7 py-3 font-semibold text-paper">
            Enter the tribute
          </Link>
        </div>
      </section>
    </div>
  );
}
import { motion } from "framer-motion";
import { events } from "../../data/events";
import SectionTitle from "../ui/SectionTitle";

export default function Journey() {
  return (
    <section className="mx-auto max-w-5xl px-5 py-20">
      <SectionTitle
        eyebrow="Begin the journey"
        title="1857 — 1947"
        text="Move through major chapters of India's struggle for independence."
      />
      <div className="relative">
        <div className="absolute left-[15px] top-0 h-full w-px bg-white/10 md:left-[24px]" />
        <div className="space-y-16">
          {events.map((event, i) => (
            <motion.article
              key={event.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: .55 }}
              className="relative pl-12 md:pl-16"
            >
              <div className="absolute left-[8px] top-2 h-4 w-4 rounded-full border-2 border-saffron bg-ink md:left-[17px]" />
              <div className="text-sm font-semibold tracking-[.25em] text-saffron">{event.year}</div>
              <h2 className="mt-2 text-4xl md:text-5xl">{event.title}</h2>
              <div className="mt-3 text-sm text-white/40">{event.location}</div>
              <p className="mt-5 max-w-2xl text-base leading-8 text-white/55">{event.description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
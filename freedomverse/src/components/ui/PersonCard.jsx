import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function PersonCard({ person }) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.2 }}
      className="group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.035]"
    >
      <div className="aspect-[4/5] overflow-hidden bg-white/5">
        <img
          src={person.image}
          alt={person.name}
          className="h-full w-full object-cover grayscale transition duration-700 group-hover:scale-105 group-hover:grayscale-0"
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
        />
      </div>
      <div className="p-5">
        <div className="text-xs uppercase tracking-[0.2em] text-saffron">{person.years}</div>
        <h3 className="mt-2 text-2xl">{person.name}</h3>
        <p className="mt-2 text-sm text-white/50">{person.title}</p>
        <p className="mt-4 line-clamp-3 text-sm leading-6 text-white/60">{person.summary}</p>
        <Link
          to={`/people/${person.id}`}
          className="mt-5 inline-block text-sm font-semibold text-saffron hover:text-white"
        >
          Explore their story →
        </Link>
      </div>
    </motion.div>
  );
}
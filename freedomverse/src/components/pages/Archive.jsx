
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

/* =========================================================
   FREEDOMVERSE — DIGITAL ARCHIVE
   Images are loaded directly from Wikimedia Commons.
   ========================================================= */

const archiveItems = [
  {
    id: 1,
    year: "1857",
    category: "DOCUMENT",
    tag: "REVOLT",
    title: "The Revolt of 1857",

    image:
      "https://commons.wikimedia.org/wiki/Special:Redirect/file/Indian%20Rebellion%20of%201857.jpg",

    description:
      "The uprising that challenged East India Company rule and spread across northern and central India.",

    story: `The Revolt of 1857 was one of the earliest large-scale challenges to British colonial authority in India.

What began as a military uprising among Indian soldiers at Meerut soon spread to Delhi, Kanpur, Lucknow, Jhansi and several other regions.

The revolt brought together soldiers, rulers, peasants and civilians who opposed different aspects of Company rule. Delhi became an important centre of resistance, with Bahadur Shah Zafar recognised as a symbolic leader.

Although the uprising was eventually suppressed, it changed the course of British rule in India and became an enduring symbol of resistance.`,

    timeline: [
      "29 March 1857 — Mangal Pandey's action at Barrackpore.",
      "10 May 1857 — The uprising begins at Meerut.",
      "May 1857 — Rebels enter Delhi.",
      "1857–1858 — Resistance spreads across several regions.",
      "1858 — British forces regain control."
    ],

    people: [
      "Mangal Pandey",
      "Rani Lakshmibai",
      "Bahadur Shah Zafar",
      "Nana Sahib",
      "Tatya Tope",
      "Begum Hazrat Mahal"
    ],

    sacrifice:
      "Thousands of soldiers, civilians and resistance fighters lost their lives during the uprising and its suppression.",

    legacy:
      "The revolt became an enduring symbol of resistance against colonial rule and contributed to major changes in the administration of India."
  },

  {
    id: 2,
    year: "1919",
    category: "PHOTOGRAPH",
    tag: "AMRITSAR",
    title: "Jallianwala Bagh",

    image:
      "https://commons.wikimedia.org/wiki/Special:Redirect/file/Jallianwallah.jpg",

    description:
      "The tragic events of 13 April 1919 became one of the darkest moments of British rule in India.",

    story: `On 13 April 1919, thousands of people gathered at Jallianwala Bagh in Amritsar during a period of intense political tension.

Brigadier-General Reginald Dyer ordered troops to fire on the gathering. The enclosed nature of the grounds made escape extremely difficult.

The massacre caused widespread shock and anger throughout India and became a major turning point in the independence movement.`,

    timeline: [
      "March 1919 — Rowlatt Acts generate widespread opposition.",
      "April 1919 — Protests spread across Punjab.",
      "13 April 1919 — Jallianwala Bagh massacre.",
      "1919 — National outrage grows throughout India.",
      "1920 — Non-Cooperation Movement begins."
    ],

    people: [
      "Mahatma Gandhi",
      "Reginald Dyer",
      "Indian Protesters",
      "Rabindranath Tagore"
    ],

    sacrifice:
      "Many civilians were killed and injured during the firing, leaving a lasting impact on Indian society.",

    legacy:
      "Jallianwala Bagh became a powerful symbol of colonial repression and strengthened the demand for Indian self-rule."
  },

  {
    id: 3,
    year: "1920",
    category: "MOVEMENT",
    tag: "1920–22",
    title: "Non-Cooperation Movement",

    image:
      "https://alchetron.com/cdn/non-cooperation-movement-33ac6597-4d14-414e-b770-6e780b67fc4-resize-750.jpeg",

    description:
      "A nationwide movement encouraging Indians to withdraw cooperation from British institutions.",

    story: `The Non-Cooperation Movement was launched under the leadership of Mahatma Gandhi and the Indian National Congress.

The movement encouraged Indians to boycott British institutions, foreign goods, government schools and other symbols of colonial authority.

Khadi and Indian-made goods became important symbols of self-reliance. Large sections of Indian society participated in a coordinated national movement against colonial rule.`,

    timeline: [
      "1920 — Movement formally launched.",
      "Boycott of foreign goods gains momentum.",
      "Students leave government institutions.",
      "Lawyers give up legal practice in some regions.",
      "1922 — Movement suspended after Chauri Chaura."
    ],

    people: [
      "Mahatma Gandhi",
      "Jawaharlal Nehru",
      "C. R. Das",
      "Ali Brothers",
      "Vallabhbhai Patel"
    ],

    sacrifice:
      "Thousands of people were arrested or faced repression for participating in demonstrations and acts of civil resistance.",

    legacy:
      "The movement demonstrated the enormous potential of organised mass participation in India's freedom struggle."
  },

  {
    id: 4,
    year: "1930",
    category: "PHOTOGRAPH",
    tag: "DANDI",
    title: "The Salt March",

    image:
      "https://commons.wikimedia.org/wiki/Special:Redirect/file/Gandhi%20Salt%20March.jpg",

    description:
      "A 24-day journey that transformed an everyday necessity into a powerful symbol of resistance.",

    story: `On 12 March 1930, Mahatma Gandhi began a historic march from Sabarmati Ashram to the coastal village of Dandi in Gujarat.

Gandhi and his initial group of volunteers walked for 24 days, attracting thousands of supporters along the way.

On reaching the coast, Gandhi broke the British salt law by making salt from seawater.

The Salt March became one of the most internationally recognised examples of non-violent civil resistance.`,

    timeline: [
      "12 March 1930 — Gandhi leaves Sabarmati Ashram.",
      "Thousands gather along the route.",
      "The march continues for 24 days.",
      "6 April 1930 — Gandhi breaks the salt law at Dandi.",
      "Civil disobedience spreads across India."
    ],

    people: [
      "Mahatma Gandhi",
      "Sarojini Naidu",
      "Abbas Tyabji",
      "Mahadev Desai",
      "Thousands of Volunteers"
    ],

    sacrifice:
      "Thousands of participants were arrested and many protesters faced violence and imprisonment.",

    legacy:
      "The Salt March became a global symbol of non-violent resistance and civil disobedience."
  },

  {
    id: 5,
    year: "1931",
    category: "PERSON",
    tag: "REVOLUTIONARY",
    title: "Bhagat Singh",

    image:
      "https://commons.wikimedia.org/wiki/Special:Redirect/file/Portrait%20photograph%20of%20Bhagat%20Singh,%201929.jpg",

    description:
      "A revolutionary thinker whose courage, ideas and sacrifice inspired generations of Indians.",

    story: `Bhagat Singh became one of the most recognised revolutionary figures of India's independence movement.

He believed that political freedom required courage, sacrifice and social transformation.

Bhagat Singh was arrested following the Central Legislative Assembly bombing of 1929. He used his trial and imprisonment to communicate his political ideas.

On 23 March 1931, Bhagat Singh was executed alongside Shivaram Rajguru and Sukhdev Thapar.`,

    timeline: [
      "1907 — Bhagat Singh is born in Punjab.",
      "1928 — Revolutionary activities intensify.",
      "1929 — Assembly bombing with Batukeshwar Dutt.",
      "1930 — Lahore Conspiracy Case.",
      "23 March 1931 — Bhagat Singh, Rajguru and Sukhdev are executed."
    ],

    people: [
      "Bhagat Singh",
      "Rajguru",
      "Sukhdev",
      "Chandrashekhar Azad",
      "Batukeshwar Dutt"
    ],

    sacrifice:
      "Bhagat Singh, Rajguru and Sukhdev were executed for their revolutionary activities.",

    legacy:
      "Bhagat Singh remains an enduring symbol of youthful courage, revolutionary thought and sacrifice."
  },

  {
    id: 6,
    year: "1942",
    category: "MOVEMENT",
    tag: "QUIT INDIA",
    title: "Quit India Movement",

    image:
      "https://commons.wikimedia.org/wiki/Special:Redirect/file/Discussing%20the%20%22Quit%20India%22%20movement%20with%20Nehru.jpg",

    description:
      "The mass movement demanding an immediate end to British colonial rule in India.",

    story: `The Quit India Movement was launched by the Indian National Congress in August 1942 during the Second World War.

Mahatma Gandhi gave the call for the British to leave India. The colonial government responded by arresting major leaders almost immediately.

Despite the arrests, protests and resistance continued across the country. Students, workers, activists and ordinary citizens participated in demonstrations and underground activities.`,

    timeline: [
      "8 August 1942 — Quit India resolution adopted.",
      "9 August 1942 — Major leaders are arrested.",
      "Mass protests spread across India.",
      "Underground resistance networks develop.",
      "1942-1944 — Colonial authorities suppress the movement."
    ],

    people: [
      "Mahatma Gandhi",
      "Aruna Asaf Ali",
      "Jayaprakash Narayan",
      "Usha Mehta",
      "Ram Manohar Lohia"
    ],

    sacrifice:
      "Thousands were arrested, while many protesters were killed or injured during the suppression of the movement.",

    legacy:
      "Quit India became one of the final major mass challenges to British authority before independence."
  },

  {
    id: 7,
    year: "1943",
    category: "MILITARY",
    tag: "INA",
    title: "Indian National Army",

    image:
      "https://thedailyvoice.in/wp-content/uploads/2021/10/azad-hind-fauz.jpg",

    description:
      "Subhas Chandra Bose and the INA pursued Indian independence through armed struggle.",

    story: `The Indian National Army became closely associated with Subhas Chandra Bose, who sought to achieve Indian independence through armed struggle.

Bose travelled to Southeast Asia and assumed leadership of the INA. Under his leadership, the Provisional Government of Free India was proclaimed in 1943.

The INA later advanced towards northeastern India alongside Japanese forces.

Although the military campaign ultimately failed, the INA trials after the war generated widespread public sympathy in India.`,

    timeline: [
      "1943 — Subhas Chandra Bose assumes leadership of the INA.",
      "1943 — Provisional Government of Free India is proclaimed.",
      "1944 — INA advances towards northeastern India.",
      "1945 — Japan surrenders.",
      "1945–46 — INA trials take place at the Red Fort."
    ],

    people: [
      "Subhas Chandra Bose",
      "Lakshmi Sahgal",
      "Shah Nawaz Khan",
      "Prem Kumar Sahgal",
      "Gurbaksh Singh Dhillon"
    ],

    sacrifice:
      "Many INA soldiers died in battle or faced imprisonment after the war.",

    legacy:
      "The INA trials generated widespread public sympathy and became an important part of the final phase of India's independence struggle."
  },

  {
    id: 8,
    year: "1947",
    category: "DOCUMENT",
    tag: "15 AUGUST",
    title: "Independence",

    image:
      "https://cdn.dnaindia.com/sites/default/files/styles/half/public/2021/08/13/990652-independence-day-august-15-1947-nehru-red-fort.jpg",

    description:
      "The historic end of British colonial rule and the beginning of independent India.",

    story: `After decades of political movements, protests, imprisonment, resistance and sacrifice, India achieved independence from British rule on 15 August 1947.

Jawaharlal Nehru became the first Prime Minister of independent India and delivered his historic address as the country entered a new era.

Independence was a moment of celebration, but it also came alongside the Partition of British India and immense human suffering.`,

    timeline: [
      "1946 — Political negotiations intensify.",
      "June 1947 — Partition plan announced.",
      "14 August 1947 — Pakistan becomes independent.",
      "15 August 1947 — India becomes independent.",
      "15 August 1947 — Nehru addresses the nation."
    ],

    people: [
      "Mahatma Gandhi",
      "Jawaharlal Nehru",
      "Sardar Vallabhbhai Patel",
      "B. R. Ambedkar",
      "Millions of Indians"
    ],

    sacrifice:
      "Independence followed decades of imprisonment, protest, violence and sacrifice by millions of Indians.",

    legacy:
      "15 August became a national symbol of freedom and the beginning of India's journey as an independent nation."
  }
];


/* =========================================================
   COMPONENT
   ========================================================= */

export default function ArchivePage() {
  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("ALL");

  /* CLOSE WITH ESC */

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setSelected(null);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  /* LOCK BODY SCROLL */

  useEffect(() => {
    document.body.style.overflow = selected ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [selected]);

  /* SEARCH + FILTER */

  const filteredItems = archiveItems.filter((item) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      item.title.toLowerCase().includes(searchText) ||
      item.year.includes(searchText) ||
      item.tag.toLowerCase().includes(searchText);

    const matchesFilter =
      filter === "ALL" || item.category === filter;

    return matchesSearch && matchesFilter;
  });

  return (
    <main className="min-h-screen bg-[#080909] text-[#eee8dc]">

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="mx-auto max-w-[1500px] px-6 pb-20 pt-32 md:px-12 lg:px-16">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >

          <div className="mb-6 text-[10px] uppercase tracking-[0.4em] text-orange-400">
            Digital Archive
          </div>

          <h1 className="max-w-5xl font-serif text-6xl leading-[0.9] tracking-tight md:text-8xl lg:text-[110px]">
            A place for
            <br />
            <span className="text-white/90">
              the record.
            </span>
          </h1>

          <p className="mt-8 max-w-2xl text-base leading-7 text-white/40 md:text-lg">
            Explore the events, movements and people that shaped
            India's journey from resistance to independence.
          </p>

        </motion.div>

      </section>


      {/* =====================================================
          ARCHIVE
      ===================================================== */}

      <section className="mx-auto max-w-[1500px] px-6 pb-28 md:px-12 lg:px-16">

        {/* HEADER */}

        <div className="mb-10 flex flex-col gap-6 border-b border-white/10 pb-7 lg:flex-row lg:items-end lg:justify-between">

          <div>

            <div className="text-[10px] uppercase tracking-[0.35em] text-white/30">
              Collection
            </div>

            <h2 className="mt-2 font-serif text-3xl md:text-4xl">
              Historical records
            </h2>

          </div>

        </div>


        {/* COUNT */}

        <div className="mb-7 flex justify-between text-xs text-white/30">

          <span>
            {filteredItems.length} records
          </span>

          <span>
            1857 — 1947
          </span>

        </div>


        {/* =====================================================
            CARDS
        ===================================================== */}

        <motion.div
          layout
          className="grid gap-5 md:grid-cols-2 xl:grid-cols-3"
        >

          <AnimatePresence mode="popLayout">

            {filteredItems.map((item, index) => (

              <motion.article
                layout
                key={item.id}

                initial={{
                  opacity: 0,
                  y: 30
                }}

                animate={{
                  opacity: 1,
                  y: 0
                }}

                exit={{
                  opacity: 0,
                  scale: 0.95
                }}

                transition={{
                  duration: 0.55,
                  delay: index * 0.05,
                  ease: [0.22, 1, 0.36, 1]
                }}

                whileHover={{
                  y: -8
                }}

                onClick={() => setSelected(item)}

                className="group cursor-pointer overflow-hidden rounded-2xl border border-white/10 bg-[#111211] transition-colors duration-500 hover:border-orange-400/40"
              >

                {/* IMAGE */}

                <div className="relative h-64 overflow-hidden bg-[#181918]">

                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    onError={(event) => {
                      event.currentTarget.style.display = "none";
                    }}
                    className="h-full w-full object-cover grayscale-[20%] transition duration-700 ease-out group-hover:scale-105 group-hover:grayscale-0"
                  />

                  {/* GRADIENT */}

                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

                  {/* YEAR */}

                  <div className="absolute left-6 top-6 text-xs tracking-[0.3em] text-orange-400">
                    {item.year}
                  </div>

                  {/* CATEGORY */}

                  <div className="absolute bottom-6 left-6 text-[9px] uppercase tracking-[0.35em] text-white/70">
                    {item.category}
                  </div>

                  {/* ARROW */}

                  <div className="absolute bottom-5 right-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/30 text-white/70 opacity-0 backdrop-blur-md transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-hover:text-orange-400">
                    ↗
                  </div>

                </div>


                {/* CONTENT */}

                <div className="p-7">

                  <div className="flex items-center justify-between">

                    <span className="rounded-full border border-white/10 px-3 py-1 text-[9px] uppercase tracking-[0.2em] text-white/40 transition group-hover:border-orange-400/30 group-hover:text-orange-400">
                      {item.tag}
                    </span>

                    <span className="text-xs text-white/20">
                      0{item.id}
                    </span>

                  </div>

                  <h3 className="mt-7 font-serif text-2xl leading-tight text-white md:text-3xl">
                    {item.title}
                  </h3>

                  <p className="mt-4 line-clamp-3 text-sm leading-6 text-white/40">
                    {item.description}
                  </p>

                  <div className="mt-7 flex items-center justify-between border-t border-white/10 pt-5">

                    <span className="text-[9px] uppercase tracking-[0.25em] text-white/25">
                      Explore record
                    </span>

                    <span className="text-white/20 transition group-hover:translate-x-1 group-hover:text-orange-400">
                      →
                    </span>

                  </div>

                </div>

              </motion.article>

            ))}

          </AnimatePresence>

        </motion.div>


        {/* NO RESULTS */}

        {filteredItems.length === 0 && (

          <div className="py-32 text-center">

            <div className="font-serif text-3xl text-white/50">
              No records found.
            </div>

            <p className="mt-3 text-sm text-white/25">
              Try another search term or category.
            </p>

          </div>

        )}

      </section>


      {/* =====================================================
          DETAIL MODAL
      ===================================================== */}

      <AnimatePresence>

        {selected && (

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}

            className="fixed inset-0 z-[100] overflow-y-auto bg-black/80 px-4 py-6 backdrop-blur-xl md:px-8 md:py-10"

            onClick={() => setSelected(null)}
          >

            <motion.div
              initial={{
                opacity: 0,
                y: 50,
                scale: 0.97
              }}

              animate={{
                opacity: 1,
                y: 0,
                scale: 1
              }}

              exit={{
                opacity: 0,
                y: 30,
                scale: 0.98
              }}

              transition={{
                duration: 0.5,
                ease: [0.22, 1, 0.36, 1]
              }}

              onClick={(event) => event.stopPropagation()}

              className="mx-auto max-w-6xl overflow-hidden rounded-3xl border border-white/10 bg-[#101110] shadow-2xl"
            >

              {/* MODAL IMAGE */}

              <div className="relative h-[300px] overflow-hidden md:h-[480px]">

                <motion.img
                  src={selected.image}
                  alt={selected.title}

                  initial={{ scale: 1.08 }}

                  animate={{ scale: 1 }}

                  transition={{
                    duration: 1.2
                  }}

                  className="h-full w-full object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#101110] via-black/20 to-black/20" />


                {/* CLOSE */}

                <button
                  onClick={() => setSelected(null)}
                  className="absolute right-6 top-6 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/30 text-xl text-white/70 backdrop-blur-md transition hover:border-orange-400/60 hover:text-orange-400"
                >
                  ×
                </button>


                {/* TITLE */}

                <div className="absolute bottom-8 left-7 md:left-12">

                  <div className="text-xs uppercase tracking-[0.3em] text-orange-400">
                    {selected.year} · {selected.category}
                  </div>

                  <h2 className="mt-4 max-w-4xl font-serif text-5xl leading-none text-white md:text-7xl">
                    {selected.title}
                  </h2>

                </div>

              </div>


              {/* MODAL CONTENT */}

              <div className="p-7 md:p-12 lg:p-16">

                {/* INTRO */}

                <div className="grid gap-10 border-b border-white/10 pb-14 md:grid-cols-[1fr_280px]">

                  <div>

                    <div className="text-[10px] uppercase tracking-[0.35em] text-orange-400">
                      Historical record
                    </div>

                    <p className="mt-5 text-lg leading-8 text-white/50">
                      {selected.description}
                    </p>

                  </div>

                  <div className="border-l border-white/10 pl-7">

                    <div className="text-[9px] uppercase tracking-[0.3em] text-white/25">
                      Archive
                    </div>

                    <div className="mt-3 font-serif text-4xl">
                      {selected.year}
                    </div>

                    <div className="mt-2 text-xs text-white/30">
                      {selected.category}
                    </div>

                  </div>

                </div>


                {/* STORY */}

                <section className="mt-14">

                  <div className="text-[10px] uppercase tracking-[0.35em] text-orange-400">
                    The story
                  </div>

                  <div className="mt-7 max-w-4xl space-y-6">

                    {selected.story.split("\n\n").map((paragraph, index) => (

                      <motion.p
                        key={index}

                        initial={{
                          opacity: 0,
                          y: 15
                        }}

                        whileInView={{
                          opacity: 1,
                          y: 0
                        }}

                        viewport={{
                          once: true
                        }}

                        className="font-serif text-xl leading-9 text-white/70 md:text-2xl"
                      >
                        {paragraph}
                      </motion.p>

                    ))}

                  </div>

                </section>


                {/* TIMELINE */}

                <section className="mt-20">

                  <div className="text-[10px] uppercase tracking-[0.35em] text-orange-400">
                    Timeline
                  </div>

                  <div className="relative mt-8 ml-2">

                    <div className="absolute bottom-0 left-[5px] top-0 w-px bg-gradient-to-b from-orange-400/70 via-orange-400/20 to-transparent" />

                    <div className="space-y-7">

                      {selected.timeline.map((event, index) => (

                        <motion.div
                          key={index}

                          initial={{
                            opacity: 0,
                            x: -15
                          }}

                          whileInView={{
                            opacity: 1,
                            x: 0
                          }}

                          viewport={{
                            once: true
                          }}

                          transition={{
                            delay: index * 0.07
                          }}

                          className="relative flex gap-6 pl-7"
                        >

                          <span className="absolute left-0 top-2 h-[11px] w-[11px] rounded-full border-2 border-orange-400 bg-[#101110]" />

                          <p className="max-w-3xl text-sm leading-7 text-white/50">
                            {event}
                          </p>

                        </motion.div>

                      ))}

                    </div>

                  </div>

                </section>


                {/* PEOPLE */}

                <section className="mt-20">

                  <div className="text-[10px] uppercase tracking-[0.35em] text-orange-400">
                    People & figures
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3">

                    {selected.people.map((person, index) => (

                      <motion.span
                        key={person}

                        initial={{
                          opacity: 0,
                          scale: 0.9
                        }}

                        whileInView={{
                          opacity: 1,
                          scale: 1
                        }}

                        viewport={{
                          once: true
                        }}

                        transition={{
                          delay: index * 0.05
                        }}

                        className="rounded-full border border-white/10 bg-white/[0.02] px-5 py-3 text-xs text-white/50 transition hover:border-orange-400/40 hover:text-orange-400"
                      >
                        {person}
                      </motion.span>

                    ))}

                  </div>

                </section>


                {/* SACRIFICE + LEGACY */}

                <div className="mt-20 grid gap-6 md:grid-cols-2">

                  <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-7">

                    <div className="text-[10px] uppercase tracking-[0.35em] text-orange-400">
                      Sacrifice
                    </div>

                    <p className="mt-5 text-sm leading-7 text-white/45">
                      {selected.sacrifice}
                    </p>

                  </div>


                  <div className="rounded-2xl border border-orange-400/20 bg-orange-400/[0.03] p-7">

                    <div className="text-[10px] uppercase tracking-[0.35em] text-orange-400">
                      Legacy
                    </div>

                    <p className="mt-5 font-serif text-lg leading-8 text-white/60">
                      {selected.legacy}
                    </p>

                  </div>

                </div>


                {/* TRIBUTE */}

                <div className="mt-20 border-y border-white/10 py-12 text-center">

                  <div className="text-3xl text-orange-400">
                    ✦
                  </div>

                  <p className="mx-auto mt-5 max-w-2xl font-serif text-2xl leading-9 text-white/60">
                    "Their courage became part of the story of a nation."
                  </p>

                  <div className="mt-5 text-[9px] uppercase tracking-[0.35em] text-white/20">
                    FreedomVerse Archive
                  </div>

                </div>


                {/* CLOSE */}

                <div className="mt-12 flex justify-center">

                  <button
                    onClick={() => setSelected(null)}
                    className="rounded-full border border-orange-400/30 px-7 py-3 text-[10px] uppercase tracking-[0.25em] text-orange-400 transition duration-300 hover:bg-orange-400 hover:text-black"
                  >
                    Close record
                  </button>

                </div>

              </div>

            </motion.div>

          </motion.div>

        )}

      </AnimatePresence>

    </main>
  );
}


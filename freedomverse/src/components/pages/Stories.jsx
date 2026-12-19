import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const stories = [
  {
    id: "01",
    year: "1857",
    title: "The Revolt of 1857",
    subtitle: "The first great uprising against Company rule.",

    intro:
      "What began as a revolt among Indian soldiers grew into a widespread uprising across northern and central India.",

    story: [
      {
        year: "1857",
        title: "The spark",
        text:
          "Tensions had been growing between Indian soldiers and the East India Company. On 29 March, Mangal Pandey attacked British officers at Barrackpore. A few weeks later, the uprising at Meerut transformed these tensions into a major rebellion."
      },
      {
        year: "10 May 1857",
        title: "Meerut rises",
        text:
          "Indian soldiers at Meerut rebelled against their British officers. The rebels marched towards Delhi, where they sought the symbolic authority of the Mughal emperor Bahadur Shah Zafar."
      },
      {
        year: "1857–1858",
        title: "Resistance spreads",
        text:
          "The uprising spread to Delhi, Kanpur, Lucknow, Jhansi, Gwalior and other regions. Leaders such as Rani Lakshmibai, Nana Sahib, Begum Hazrat Mahal and Tatya Tope became important figures in the resistance."
      },
      {
        year: "1858",
        title: "The final battles",
        text:
          "British forces gradually recaptured the major centres of rebellion. Rani Lakshmibai died fighting near Gwalior in June 1858, while other rebel leaders continued resistance."
      }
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

    significance:
      "The Revolt of 1857 failed to overthrow British rule, but it fundamentally changed the course of colonial administration. In 1858, rule of India passed from the East India Company to the British Crown.",

    tribute:
      "The men and women who resisted in 1857 became enduring symbols of courage and resistance against colonial rule."
  },

  {
    id: "02",
    year: "1919",
    title: "The Day Amritsar Changed",
    subtitle: "Jallianwala Bagh and a nation awakened.",

    intro:
      "The tragedy at Jallianwala Bagh became one of the darkest moments of British rule in India.",

    story: [
      {
        year: "1919",
        title: "A tense India",
        text:
          "After the First World War, political tensions were high. The Rowlatt Acts gave the colonial government sweeping powers to suppress political activity, leading to widespread protests."
      },
      {
        year: "13 April 1919",
        title: "Jallianwala Bagh",
        text:
          "Thousands gathered at Jallianwala Bagh in Amritsar. Brigadier-General Reginald Dyer ordered troops to fire on the crowd. The troops continued firing until much of their ammunition had been used."
      },
      {
        year: "After the massacre",
        title: "Shock across India",
        text:
          "News of the massacre spread rapidly. The incident generated widespread anger and changed how many Indians viewed British rule."
      },
      {
        year: "1920",
        title: "A new phase",
        text:
          "The tragedy contributed to the growing demand for mass resistance. Gandhi soon launched the Non-Cooperation Movement, seeking to challenge colonial rule through non-violent action."
      }
    ],

    people: [
      "Mahatma Gandhi",
      "Reginald Dyer",
      "Indian Protesters"
    ],

    sacrifice:
      "A large number of civilians were killed and injured during the firing at Jallianwala Bagh.",

    significance:
      "Jallianwala Bagh became a major turning point in India's struggle for independence and deepened opposition to British rule.",

    tribute:
      "The victims are remembered as civilians whose deaths became part of the larger story of India's struggle for freedom."
  },

  {
    id: "03",
    year: "1930",
    title: "The Salt March",
    subtitle: "How salt became a symbol of freedom.",

    intro:
      "A simple substance became the centre of one of the most powerful acts of civil disobedience in modern history.",

    story: [
      {
        year: "Early 1930",
        title: "The salt question",
        text:
          "The British government controlled the production and sale of salt and imposed a tax on it. Gandhi chose salt because it was something every Indian used, regardless of wealth or social position."
      },
      {
        year: "12 March 1930",
        title: "The journey begins",
        text:
          "Gandhi left Sabarmati Ashram with 78 carefully selected volunteers. They began walking towards the coastal village of Dandi."
      },
      {
        year: "24 days",
        title: "India walks",
        text:
          "As the march moved through villages, thousands gathered to hear Gandhi speak. The journey attracted enormous public attention and turned civil disobedience into a mass movement."
      },
      {
        year: "6 April 1930",
        title: "Dandi",
        text:
          "At Dandi, Gandhi picked up salt made from seawater, symbolically breaking the British salt law. Similar acts of civil disobedience soon spread across India."
      }
    ],

    people: [
      "Mahatma Gandhi",
      "Sarojini Naidu",
      "Abbas Tyabji",
      "Thousands of Volunteers"
    ],

    sacrifice:
      "Many participants in the Civil Disobedience Movement were arrested, beaten and imprisoned for challenging colonial laws.",

    significance:
      "The Salt March demonstrated the power of non-violent mass participation and attracted international attention to India's independence struggle.",

    tribute:
      "The march remains one of the strongest examples of how an ordinary object can become a powerful symbol of freedom."
  },

  {
    id: "04",
    year: "1928–1931",
    title: "Bhagat Singh",
    subtitle: "A revolutionary, thinker and symbol of youthful courage.",

    intro:
      "Bhagat Singh became one of the most remembered revolutionary figures of India's independence movement.",

    story: [
      {
        year: "1928",
        title: "Lala Lajpat Rai",
        text:
          "Bhagat Singh and his associates became involved in revolutionary politics during a period of intense opposition to British rule. The death of Lala Lajpat Rai after a police action deeply affected the revolutionary movement."
      },
      {
        year: "1929",
        title: "Central Legislative Assembly",
        text:
          "Bhagat Singh and Batukeshwar Dutt threw non-lethal bombs inside the Central Legislative Assembly in Delhi. They deliberately stayed at the scene and used the trial as a platform to express their political ideas."
      },
      {
        year: "1930",
        title: "The trial",
        text:
          "Bhagat Singh and his associates were tried in the Lahore Conspiracy Case. During imprisonment, he and other prisoners protested against discriminatory treatment of Indian political prisoners."
      },
      {
        year: "23 March 1931",
        title: "The final sacrifice",
        text:
          "Bhagat Singh, Rajguru and Sukhdev were executed in Lahore. Their deaths generated enormous public emotion and turned them into enduring symbols of revolutionary nationalism."
      }
    ],

    people: [
      "Bhagat Singh",
      "Rajguru",
      "Sukhdev",
      "Batukeshwar Dutt",
      "Chandrashekhar Azad"
    ],

    sacrifice:
      "Bhagat Singh, Rajguru and Sukhdev were executed on 23 March 1931. Their willingness to face death made them symbols of sacrifice for generations of Indians.",

    significance:
      "Bhagat Singh's writings and actions influenced India's revolutionary movement and inspired generations of young people.",

    tribute:
      "His legacy extends beyond his execution. He is remembered for courage, political conviction and his willingness to sacrifice his life for his ideals."
  },

  {
    id: "05",
    year: "1942",
    title: "Quit India",
    subtitle: "One final demand: British rule must end.",

    intro:
      "In August 1942, the Indian National Congress launched a mass movement demanding an immediate end to British rule.",

    story: [
      {
        year: "8 August 1942",
        title: "The resolution",
        text:
          "The All India Congress Committee met at Gowalia Tank Maidan in Bombay and adopted the Quit India resolution. Gandhi called for an end to British rule and urged Indians to remain committed to non-violent resistance."
      },
      {
        year: "9 August 1942",
        title: "Leaders arrested",
        text:
          "The British government arrested Gandhi and many other Congress leaders almost immediately. With the central leadership imprisoned, local activists began organising resistance across the country."
      },
      {
        year: "1942–1944",
        title: "The movement spreads",
        text:
          "Protests, strikes, underground networks and acts of resistance appeared in different parts of India. Aruna Asaf Ali became an important symbol of the movement after raising the Congress flag in Bombay."
      },
      {
        year: "The final years",
        title: "Pressure grows",
        text:
          "Although the movement was suppressed, the political situation after the Second World War made continued British rule increasingly difficult."
      }
    ],

    people: [
      "Mahatma Gandhi",
      "Aruna Asaf Ali",
      "Jayaprakash Narayan",
      "Ram Manohar Lohia",
      "Usha Mehta"
    ],

    sacrifice:
      "Thousands of protesters were arrested and many were killed or injured during the repression of the movement.",

    significance:
      "Quit India became one of the largest mass challenges to British authority and marked a decisive stage in the final years before independence.",

    tribute:
      "The movement is remembered for ordinary people who continued resisting even after much of the national leadership had been imprisoned."
  },

  {
    id: "06",
    year: "1943–1945",
    title: "The Indian National Army",
    subtitle: "Subhas Chandra Bose and the struggle from Southeast Asia.",

    intro:
      "Far from the main centres of the Indian nationalist movement, Subhas Chandra Bose pursued independence through an armed struggle.",

    story: [
      {
        year: "1943",
        title: "A different path",
        text:
          "Subhas Chandra Bose travelled to Southeast Asia and took leadership of the Indian National Army, which sought to fight British rule with military force."
      },
      {
        year: "1943",
        title: "Azad Hind",
        text:
          "Bose proclaimed the Provisional Government of Free India and called for armed struggle to liberate India from British rule."
      },
      {
        year: "1944",
        title: "Towards India",
        text:
          "INA forces advanced with Japanese troops towards northeastern India during the Imphal and Kohima campaign. The offensive ultimately failed."
      },
      {
        year: "1945",
        title: "The INA Trials",
        text:
          "After the war, several INA officers were put on trial at the Red Fort in Delhi. The trials generated widespread public sympathy and demonstrations across India."
      }
    ],

    people: [
      "Subhas Chandra Bose",
      "Lakshmi Sahgal",
      "Shah Nawaz Khan",
      "Prem Kumar Sahgal",
      "Gurbaksh Singh Dhillon"
    ],

    sacrifice:
      "Many INA soldiers faced imprisonment, battlefield deaths and harsh conditions during their attempt to fight their way into India.",

    significance:
      "The INA trials generated widespread public support and contributed to the political pressure surrounding the final years of British rule.",

    tribute:
      "The INA represents another dimension of India's independence struggle: the belief that freedom could also be pursued through organised armed resistance."
  }
];

export default function StoriesPage() {
  const [activeStory, setActiveStory] = useState(null);

  return (
    <section className="mx-auto max-w-6xl px-6 py-20">

      {/* HEADER */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="text-[10px] uppercase tracking-[0.3em] text-orange-400">
          Stories
        </div>

        <h1 className="mt-3 font-serif text-5xl leading-tight text-[#f1eadf] md:text-6xl">
          History told as stories.
        </h1>

        <p className="mt-4 max-w-2xl text-sm leading-7 text-white/45">
          Enter the moments, movements and lives that shaped India's journey
          towards independence.
        </p>
      </motion.div>

      {/* STORY CARDS */}
      <div className="mt-12 grid gap-4 md:grid-cols-2">

        {stories.map((story, index) => {

          const isOpen = activeStory === story.id;

          return (
                <motion.article
                key={story.id}
                layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{
                        opacity: 1,
                        y: 0,
                      }}
                      transition={{
                        layout: {
                          duration: 0.65,
                          ease: [0.22, 1, 0.36, 1],
                        },
                        opacity: {
                          duration: 0.45,
                          delay: index * 0.05,
                        },
                        y: {
                          duration: 0.5,
                          delay: index * 0.05,
                          ease: [0.22, 1, 0.36, 1],
                        },
                      }}
              className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
                isOpen
                  ? "border-orange-400/40 bg-[#15120f] md:col-span-2"
                  : "border-white/10 bg-white/[0.025] hover:border-orange-400/30 hover:bg-white/[0.04]"
              }`}
            >

              {/* CARD HEADER */}
              <button
                onClick={() =>
                  setActiveStory(isOpen ? null : story.id)
                }
                className="w-full p-6 text-left md:p-8"
              >

                <div className="flex items-start justify-between">

                  <span className="text-[10px] tracking-[0.2em] text-orange-400">
                    {story.id}
                  </span>

                  <span className="text-xs text-white/30">
                    {story.year}
                  </span>

                </div>

                <h2 className="mt-10 font-serif text-3xl text-[#f1eadf] md:text-4xl">
                  {story.title}
                </h2>

                <p className="mt-2 text-sm text-white/45">
                  {story.subtitle}
                </p>

                {!isOpen && (
                  <p className="mt-5 text-xs leading-6 text-white/35">
                    {story.intro}
                  </p>
                )}

                <div className="mt-6 flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-orange-400">
                  {isOpen ? "Close story" : "Read the story"}
                  <span className="text-lg">
                    {isOpen ? "↑" : "→"}
                  </span>
                </div>

              </button>

              {/* STORY CONTENT */}
              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.45 }}
                  >

                    <div className="border-t border-white/10 px-6 pb-10 pt-8 md:px-10">

                      {/* INTRO */}
                      <div className="max-w-3xl">
                        <div className="text-[10px] uppercase tracking-[0.25em] text-orange-400">
                          The story
                        </div>

                        <p className="mt-4 font-serif text-2xl leading-relaxed text-white/90">
                          {story.intro}
                        </p>
                      </div>

                      {/* TIMELINE */}
                      <div className="mt-12">

                        <div className="text-[10px] uppercase tracking-[0.25em] text-white/30">
                          Journey through history
                        </div>

                        <div className="mt-8 space-y-8">

                          {story.story.map((chapter, chapterIndex) => (
                            <motion.div
                              key={chapter.title}
                              initial={{ opacity: 0, x: -15 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{
                                delay: chapterIndex * 0.1
                              }}
                              className="relative grid gap-4 md:grid-cols-[120px_1fr]"
                            >

                              {/* YEAR */}
                              <div className="text-xs font-medium text-orange-400">
                                {chapter.year}
                              </div>

                              {/* CONTENT */}
                              <div className="border-l border-orange-400/20 pl-6">

                                <h3 className="font-serif text-2xl text-white">
                                  {chapter.title}
                                </h3>

                                <p className="mt-3 max-w-3xl text-sm leading-7 text-white/50">
                                  {chapter.text}
                                </p>

                              </div>

                            </motion.div>
                          ))}

                        </div>
                      </div>

                      {/* PEOPLE */}
                      <div className="mt-14 grid gap-8 md:grid-cols-2">

                        <div>

                          <div className="text-[10px] uppercase tracking-[0.25em] text-orange-400">
                            People
                          </div>

                          <div className="mt-4 flex flex-wrap gap-2">

                            {story.people.map((person) => (
                              <span
                                key={person}
                                className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs text-white/60"
                              >
                                {person}
                              </span>
                            ))}

                          </div>

                        </div>

                        {/* SACRIFICE */}
                        <div>

                          <div className="text-[10px] uppercase tracking-[0.25em] text-orange-400">
                            Sacrifice
                          </div>

                          <p className="mt-4 text-sm leading-7 text-white/50">
                            {story.sacrifice}
                          </p>

                        </div>

                      </div>

                      {/* SIGNIFICANCE */}
                      <div className="mt-10 border-t border-white/10 pt-8">

                        <div className="text-[10px] uppercase tracking-[0.25em] text-orange-400">
                          Why it matters
                        </div>

                        <p className="mt-4 max-w-4xl text-lg leading-8 text-white/65">
                          {story.significance}
                        </p>

                      </div>

                      {/* TRIBUTE */}
                      <div className="mt-10 rounded-xl border border-orange-400/20 bg-orange-400/[0.035] p-6">

                        <div className="text-[10px] uppercase tracking-[0.25em] text-orange-400">
                          A tribute
                        </div>

                        <p className="mt-4 font-serif text-xl leading-8 text-white/75">
                          “{story.tribute}”
                        </p>

                      </div>

                    </div>

                  </motion.div>
                )}
              </AnimatePresence>

            </motion.article>
          );
        })}

      </div>

      {/* FOOTER */}
      <div className="mt-16 border-t border-white/10 pt-8 text-center">

        <p className="font-serif text-xl text-white/60">
          Freedom was not a single moment.
        </p>

        <p className="mt-2 text-xs tracking-wide text-white/30">
          It was a journey of courage, sacrifice and countless voices.
        </p>
        

      </div>

    </section>
  );
}
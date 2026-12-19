import React from "react";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#080909] text-white">
      <div className="mx-auto max-w-[1500px] px-6 py-16 md:px-12 lg:px-16">

        {/* TOP */}
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">

          {/* BRAND */}
          <div className="lg:col-span-2">

            <h2 className="font-serif text-4xl tracking-tight md:text-5xl">
              Freedom<span className="text-orange-400">Verse</span>
            </h2>

            <p className="mt-5 max-w-md text-sm leading-7 text-white/40">
              Preserving the stories, struggles and sacrifices that
              shaped India's journey to independence.
            </p>

            <div className="mt-7 text-[10px] uppercase tracking-[0.3em] text-orange-400">
              1857 — 1947
            </div>

          </div>


          {/* EXPLORE */}
          <div>

            <h3 className="text-[10px] uppercase tracking-[0.3em] text-white/30">
              Explore
            </h3>

            <div className="mt-6 flex flex-col gap-4">

              <a href="/journey" className="text-sm text-white/50 transition hover:text-orange-400">
                Journey
              </a>

              <a href="/map" className="text-sm text-white/50 transition hover:text-orange-400">
                Map
              </a>

              <a href="/stories" className="text-sm text-white/50 transition hover:text-orange-400">
                Stories
              </a>

              <a href="/archive" className="text-sm text-white/50 transition hover:text-orange-400">
                Archive
              </a>

              <a href="/tribute" className="text-sm text-white/50 transition hover:text-orange-400">
                Tribute
              </a>

              <a href="/quiz" className="text-sm text-white/50 transition hover:text-orange-400">
                Quiz
              </a>

            </div>

          </div>


          {/* CONNECT */}
          <div>

            <h3 className="text-[10px] uppercase tracking-[0.3em] text-white/30">
              Connect
            </h3>

            <div className="mt-6 flex flex-col gap-4">

              <a
                href="emailto:-email@example.com"
                className="text-sm text-white/50 transition hover:text-orange-400"
              >
                Contact 
              </a>

              <a
                href="#"
                className="text-sm text-white/50 transition hover:text-orange-400"
              >
                GitHub
              </a>

              <a
                href="#"
                className="text-sm text-white/50 transition hover:text-orange-400"
              >
                LinkedIn
              </a>

            </div>

          </div>

        </div>


        {/* DIVIDER */}
        <div className="my-12 h-px bg-white/10" />


        {/* BOTTOM */}
        <div className="flex flex-col gap-5 text-xs text-white/30 md:flex-row md:items-center md:justify-between">

          <div>
            Developed by{" "}
            <span className="text-white/70">
              Cherishka
            </span>
          </div>

          <div>
            © 2026 FreedomVerse
          </div>

        </div>


        {/* TAGLINE */}
        <div className="mt-8 text-center">

          <p className="font-serif text-lg italic text-white/20">
            "Freedom was not given. It was earned."
          </p>

        </div>

      </div>
    </footer>
  );
}
import React from "react";
import "./skills.css";

export default function SkillsChart() {
  return (
    <main className="mx-auto flex flex-col items-center justify-center relative">
      {/* Section Header */}
      <header className="mb-12">
        <h1 className="text-6xl md:text-8xl font-bold tracking-widest text-skill-cyan text-glow-cyan uppercase">
          Skills
        </h1>
      </header>

      {/* Skills Chart */}
      <section
        className="relative w-[350px] h-[350px] md:w-[450px] md:h-[450px] flex items-center justify-center"
        data-purpose="skills-chart-container"
      >
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 200 200">
          <defs>
            <filter id="glow-blue-filter" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur in="SourceGraphic" result="blur" stdDeviation="4" />
              <feComponentTransfer in="blur" result="boostedBlur">
                <feFuncA type="linear" slope="2" />
              </feComponentTransfer>
              <feMerge>
                <feMergeNode in="boostedBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            <filter id="glow-purple-filter" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur in="SourceGraphic" result="blur" stdDeviation="4" />
              <feComponentTransfer in="blur" result="boostedBlur">
                <feFuncA type="linear" slope="2" />
              </feComponentTransfer>
              <feMerge>
                <feMergeNode in="boostedBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            <filter id="glow-pink-filter" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur in="SourceGraphic" result="blur" stdDeviation="4" />
              <feComponentTransfer in="blur" result="boostedBlur">
                <feFuncA type="linear" slope="2" />
              </feComponentTransfer>
              <feMerge>
                <feMergeNode in="boostedBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            <filter id="glow-orange-filter" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur in="SourceGraphic" result="blur" stdDeviation="4" />
              <feComponentTransfer in="blur" result="boostedBlur">
                <feFuncA type="linear" slope="2" />
              </feComponentTransfer>
              <feMerge>
                <feMergeNode in="boostedBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            <filter id="glow-magenta-filter" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur in="SourceGraphic" result="blur" stdDeviation="4" />
              <feComponentTransfer in="blur" result="boostedBlur">
                <feFuncA type="linear" slope="2" />
              </feComponentTransfer>
              <feMerge>
                <feMergeNode in="boostedBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            <filter id="glow-lime-filter" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur in="SourceGraphic" result="blur" stdDeviation="4" />
              <feComponentTransfer in="blur" result="boostedBlur">
                <feFuncA type="linear" slope="2" />
              </feComponentTransfer>
              <feMerge>
                <feMergeNode in="boostedBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <g transform="rotate(-90 100 100)">
            <path
              d="M100 100 L 100 0 A 100 100 0 0 1 170.71 29.29 z"
              fill="none"
              filter="url(#glow-blue-filter)"
              stroke="#00ffff"
              strokeWidth="2"
            />
            <path
              d="M100 100 L 170.71 29.29 A 100 100 0 0 1 200 100 z"
              fill="none"
              filter="url(#glow-purple-filter)"
              stroke="#aa00ff"
              strokeWidth="2"
            />
            <path
              d="M100 100 L 200 100 A 100 100 0 0 1 170.71 170.71 z"
              fill="none"
              filter="url(#glow-pink-filter)"
              stroke="#ff4081"
              strokeWidth="2"
            />
            <path
              d="M100 100 L 170.71 170.71 A 100 100 0 0 1 100 200 z"
              fill="none"
              filter="url(#glow-orange-filter)"
              stroke="#ffab40"
              strokeWidth="2"
            />
            <path
              d="M100 100 L 100 200 A 100 100 0 0 1 29.29 170.71 z"
              fill="none"
              filter="url(#glow-magenta-filter)"
              stroke="#d500f9"
              strokeWidth="2"
            />
            <path
              d="M100 100 L 29.29 170.71 A 100 100 0 0 1 0 100 z"
              fill="none"
              filter="url(#glow-lime-filter)"
              stroke="#76ff03"
              strokeWidth="2"
            />
            <path
              d="M100 100 L 0 100 A 100 100 0 0 1 100 0 z"
              fill="none"
              filter="url(#glow-blue-filter)"
              stroke="#40c4ff"
              strokeWidth="2"
            />
          </g>
        </svg>

        {/* Labels container */}
        <div className="absolute inset-0" data-purpose="skill-labels-container">
          {/* Wordpress */}
          <div className="absolute" style={{ top: "10%", left: "15%" }}>
            <div className="relative flex items-center">
              <span className="whitespace-nowrap -translate-x-full pr-2 text-sm md:text-base">
                Wordpress
              </span>
              <div className="w-10 h-px bg-skill-blue" />
              <div className="w-2.5 h-2.5 rounded-full bg-skill-blue dot-glow absolute right-0 translate-x-1/2" />
            </div>
          </div>

          {/* Jquery */}
          <div className="absolute" style={{ top: "10%", right: "15%" }}>
            <div className="relative flex items-center">
              <div className="w-2.5 h-2.5 rounded-full bg-skill-purple dot-glow absolute left-0 -translate-x-1/2" />
              <div className="w-10 h-px bg-skill-purple" />
              <span className="whitespace-nowrap pl-2 text-sm md:text-base">Jquery</span>
            </div>
          </div>

          {/* Flash */}
          <div className="absolute" style={{ top: "30%", right: "5%" }}>
            <div className="relative flex items-center">
              <div className="w-2.5 h-2.5 rounded-full bg-skill-pink dot-glow absolute left-0 -translate-x-1/2" />
              <div className="w-10 h-px bg-skill-pink" />
              <span className="whitespace-nowrap pl-2 text-sm md:text-base">Flash</span>
            </div>
          </div>

          {/* Illustrator */}
          <div className="absolute" style={{ bottom: "30%", right: "5%" }}>
            <div className="relative flex items-center">
              <div className="w-2.5 h-2.5 rounded-full bg-skill-orange dot-glow absolute left-0 -translate-x-1/2" />
              <div className="w-10 h-px bg-skill-orange" />
              <span className="whitespace-nowrap pl-2 text-sm md:text-base">Illustrator</span>
            </div>
          </div>

          {/* Photoshop */}
          <div className="absolute" style={{ bottom: "10%", right: "15%" }}>
            <div className="relative flex items-center">
              <div className="w-2.5 h-2.5 rounded-full bg-skill-magenta dot-glow absolute left-0 -translate-x-1/2" />
              <div className="w-10 h-px bg-skill-magenta" />
              <span className="whitespace-nowrap pl-2 text-sm md:text-base">Photoshop</span>
            </div>
          </div>

          {/* CSS */}
          <div className="absolute" style={{ bottom: "10%", left: "15%" }}>
            <div className="relative flex items-center">
              <span className="whitespace-nowrap -translate-x-full pr-2 text-sm md:text-base">CSS</span>
              <div className="w-10 h-px bg-skill-lime" />
              <div className="w-2.5 h-2.5 rounded-full bg-skill-lime dot-glow absolute right-0 translate-x-1/2" />
            </div>
          </div>

          {/* XHTML/HTML */}
          <div className="absolute" style={{ top: "45%", left: "-10%" }}>
            <div className="relative flex items-center">
              <span className="whitespace-nowrap -translate-x-full pr-2 text-sm md:text-base">XHTML/HTML</span>
              <div className="w-10 h-px bg-skill-blue" />
              <div className="w-2.5 h-2.5 rounded-full bg-skill-blue dot-glow absolute right-0 translate-x-1/2" />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
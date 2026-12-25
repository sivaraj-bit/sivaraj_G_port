
import { useEffect, useState } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { socialLinks } from "../data/socials";

const roles = ["MERN Stack Developer", "Full Stack Developer"];

// Email, GitHub and LinkedIn only
const heroLinks = socialLinks.filter((link) => link.name !== "Resume");

// Achievement highlights
const stats = [
  { value: "6+", label: "Projects Built" },
  { value: "MERN", label: "Core Tech Stack" },
  { value: "2026", label: "B.Sc. Data Science Graduate" },
];

// Technology badges
const badges = [
  { name: "React", position: "left-0 top-[12%]", delay: "0s" },
  { name: "Node.js", position: "right-0 top-[24%]", delay: "-1.5s" },
  { name: "MongoDB", position: "left-0 bottom-[28%]", delay: "-3s" },
  { name: "JavaScript", position: "right-0 bottom-[14%]", delay: "-4.5s" },
];

// Typing animation
function TypedRole() {
  const [index, setIndex] = useState(0);
  const [length, setLength] = useState(0);
  const [deleting, setDeleting] = useState(false);

  const [reduceMotion] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  const word = roles[index];

  useEffect(() => {
    if (reduceMotion) return;

    const full = !deleting && length === word.length;
    const delay = full ? 1600 : deleting ? 35 : 75;

    const timer = setTimeout(() => {
      if (full) {
        setDeleting(true);
      } else if (deleting && length === 0) {
        setDeleting(false);
        setIndex((i) => (i + 1) % roles.length);
      } else {
        setLength((n) => n + (deleting ? -1 : 1));
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [length, deleting, word, reduceMotion]);

  return (
    <p className="flex h-9 items-center justify-center font-mono text-base font-semibold text-accent lg:justify-start sm:text-xl">
      <span className="sr-only">{roles.join(", ")}</span>

      <span aria-hidden="true">
        {reduceMotion ? roles[0] : word.slice(0, length)}
        <span className="type-cursor">_</span>
      </span>
    </p>
  );
}

function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-page px-5 pb-16 pt-28 text-ink md:px-10"
    >
      <style>{`
        @keyframes hero-float {
          50% {
            transform: translateY(-10px);
          }
        }
      `}</style>

      <div className="mx-auto w-full max-w-6xl">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-10">

          {/* Introduction */}
          <div className="min-w-0 text-center lg:text-left">
            <h1
              className="animate-fade-up font-display text-[clamp(3rem,9vw,5.5rem)] font-bold leading-none tracking-tighter"
              style={{ animationDelay: "0.1s" }}
            >
              Sivaraj G<span className="text-brand">.</span>
            </h1>

            <div
              className="mt-3 animate-fade-up"
              style={{ animationDelay: "0.2s" }}
            >
              <TypedRole />
            </div>

            <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-muted sm:text-lg sm:leading-8 lg:mx-0">
              I'm a Full Stack Developer passionate about building modern,
              responsive, and user-focused web applications. I work with React,
              Node.js, Express.js, and MongoDB to turn ideas into functional
              digital experiences. I enjoy solving problems, exploring new
              technologies, and creating applications that combine clean design
              with reliable functionality.
            </p>

            {/* Action buttons */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
              <a
                href="#projects"
                className="inline-flex items-center gap-1.5 rounded-full bg-brand px-7 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-brand-dark"
              >
                View My Projects
                <ArrowUpRight size={16} />
              </a>

              <a
                href="/Sivaraj_G_CV.pdf"
                download="Sivaraj_G_CV.pdf"
                className="inline-flex items-center gap-1.5 rounded-full border border-line bg-card px-7 py-3 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
              >
                Download CV
                <ArrowDown size={16} />
              </a>
            </div>

            {/* Social links */}
            <div className="mt-5 flex items-center justify-center gap-3 lg:justify-start">
              {heroLinks.map(({ name, href, icon: Icon, external }) => (
                <a
                  key={name}
                  href={href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  aria-label={name}
                  title={name}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-card text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Modern Portrait Card */}
          <div
            className="relative mx-auto w-full min-w-0 max-w-[420px] animate-fade-up py-8 motion-reduce:animate-none"
            style={{ animationDelay: "0.25s" }}
          >
            {/* Ambient glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 h-[75%] w-[75%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/25 blur-[90px]"
            />

            <div
              aria-hidden="true"
              className="absolute inset-x-[12%] inset-y-[8%] rotate-6 rounded-[2rem] border border-accent/30 bg-accent/5"
            />

            {/* Portrait image */}
            <div className="group relative mx-auto w-[72%]">
              <div className="relative overflow-hidden rounded-[2rem] border border-line bg-card p-2 shadow-2xl transition-all duration-500 group-hover:-translate-y-2 group-hover:border-brand motion-reduce:transform-none motion-reduce:transition-none">

                <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-surface">
                  <img
                    src="/images/profile1.png"
                    alt="Portrait of Sivaraj G."
                    width="300"
                    height="375"
                    fetchPriority="high"
                    decoding="async"
                    className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105 motion-reduce:transform-none motion-reduce:transition-none"
                  />

                  {/* Bottom image gradient */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-page/70 to-transparent"
                  />
                </div>

                {/* Top accent */}
                <span
                  aria-hidden="true"
                  className="absolute left-5 top-5 h-2 w-12 rounded-full bg-gradient-to-r from-brand to-accent"
                />
              </div>

              {/* Corner accents */}
              <span
                aria-hidden="true"
                className="absolute -right-3 -top-3 h-12 w-12 rounded-tr-2xl border-r-2 border-t-2 border-accent"
              />

              <span
                aria-hidden="true"
                className="absolute -bottom-3 -left-3 h-12 w-12 rounded-bl-2xl border-b-2 border-l-2 border-brand"
              />
            </div>

            {/* Floating technology badges */}
            <ul aria-label="Main technologies">
              {badges.map((badge) => (
                <li
                  key={badge.name}
                  className={`absolute ${badge.position} [animation:hero-float_6s_ease-in-out_infinite] motion-reduce:[animation:none]`}
                  style={{ animationDelay: badge.delay }}
                >
                  <span className="flex items-center gap-2 rounded-xl border border-line bg-card/95 px-3 py-2 font-mono text-xs font-semibold text-ink shadow-xl backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-accent sm:text-sm">
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 rounded-full bg-accent"
                    />
                    {badge.name}
                  </span>
                </li>
              ))}
            </ul>

            {/* Availability label */}
            <p className="absolute bottom-0 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-line bg-card px-4 py-2 text-xs font-semibold text-ink shadow-xl">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-accent"
              />
              Available for Opportunities
            </p>
          </div>
        </div>

        {/* Achievement highlights */}
        <dl className="mt-10 grid divide-y divide-line border-y border-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="group flex flex-col-reverse items-center justify-end px-4 py-7 text-center"
            >
              <dt className="mt-3 text-sm font-medium text-muted transition-colors group-hover:text-ink">
                {stat.label}
              </dt>

              <dd className="font-display text-5xl font-bold tracking-tight text-ink transition duration-300 group-hover:-translate-y-1 group-hover:text-brand motion-reduce:transform-none motion-reduce:transition-none">
                {stat.value}
              </dd>

              <span
                aria-hidden="true"
                className="order-last mb-3 h-1 w-8 rounded-full bg-gradient-to-r from-brand to-accent transition-all duration-300 group-hover:w-16 motion-reduce:transition-none"
              />
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export default Hero;

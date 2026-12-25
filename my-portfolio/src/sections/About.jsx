
import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Check,
  LayoutTemplate,
  RefreshCw,
  Server,
} from "lucide-react";
import { socialLinks } from "../data/socials";

const email = socialLinks.find((link) => link.name === "Email");

// Currently learning
const learning = ["Node.js", "MongoDB", "Firebase"];

// Facts shown in the profile card
const facts = [
  { label: "Degree", value: "B.Sc. Data Science" },
  { label: "College", value: "Nehru Memorial College (Autonomous), Trichy" },
  { label: "Graduated", value: "2026" },
  { label: "Focus", value: "Full stack web development (MERN)" },
  { label: "Status", value: "Open to entry-level roles" },
];

// Strengths
const strengths = [
  "Developed and deployed 4 full-stack applications.",
  "Created responsive and interactive interfaces using React and Tailwind CSS.",
  "Designed and integrated REST APIs using Node.js and Express.js.",
  "Managed application data using MongoDB Atlas.",
  "Deployed and maintained applications using Vercel and Render.",
];

// How I work
const approach = [
  {
    Icon: LayoutTemplate,
    title: "Interface first",
    text: "I start with a clean layout that works on every screen size.",
  },
  {
    Icon: Server,
    title: "Backend that fits",
    text: "I add the Node.js, Express and MongoDB logic each project needs.",
  },
  {
    Icon: RefreshCw,
    title: "Improve as I learn",
    text: "I go back to my projects and refine them as my skills grow.",
  },
];

// My journey
const journey = [
  {
    number: "01",
    period: "2023 – 2026",
    title: "Education",
    subtitle: "B.Sc. Data Science",
    detail: "Nehru Memorial College (Autonomous), Trichy",
    description:
      "Built a foundation in programming, logical thinking, data analysis and problem solving.",
  },
  {
    number: "02",
    period: "The beginning",
    title: "Frontend Development",
    subtitle: "HTML · CSS · JavaScript",
    description:
      "Started building responsive websites and learned how to turn ideas into working pages.",
  },
  {
    number: "03",
    period: "Growing further",
    title: "React Development",
    subtitle: "React · Tailwind CSS",
    description:
      "Learned component-based development and built interactive web applications.",
  },
  {
    number: "04",
    period: "Currently",
    title: "MERN Stack Development",
    subtitle: "Node.js · Express · MongoDB",
    description:
      "Building full stack applications, improving my skills and preparing for my first developer role.",
  },
];

// Scroll reveal animation
function Appear({ children, delay = 0, className = "" }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) observer.observe(ref.current);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition duration-700 ease-out motion-reduce:transition-none ${
        visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

// Section heading
function Heading({ children }) {
  return (
    <Appear className="mb-10 mt-28 text-center">
      <h3 className="text-3xl font-bold md:text-4xl">{children}</h3>
      <span
        aria-hidden="true"
        className="mx-auto mt-4 block h-1 w-12 rounded-full bg-gradient-to-r from-brand to-accent"
      />
    </Appear>
  );
}

function About() {
  return (
    <section
      id="about"
      className="bg-page px-5 py-24 text-ink md:px-10 md:py-28"
    >
      <style>{`
        @keyframes about-float {
          50% {
            transform: translateY(-8px);
          }
        }
      `}</style>

      <div className="mx-auto max-w-6xl">
        {/* Heading */}
        <Appear className="text-center">
          <h2 className="text-5xl font-bold tracking-tight md:text-7xl">
            About me<span className="text-brand">.</span>
          </h2>
          <p className="mt-3 text-muted">My journey so far</p>
        </Appear>

        {/* Introduction and profile card */}
        <div className="mt-16 grid items-start gap-14 lg:grid-cols-[1.3fr_0.7fr] lg:gap-16">
          {/* Introduction */}
          <div className="min-w-0 leading-7 text-muted sm:text-lg sm:leading-8">
            <Appear>
              <p className="border-l-4 border-brand pl-5 text-lg font-medium leading-8 text-ink sm:text-2xl sm:leading-10">
                I'm a passionate Full Stack Developer and B.Sc. Data
                Science graduate who enjoys transforming ideas into meaningful
                digital experiences. My journey in web development has allowed
                me to explore frontend and backend technologies, develop
                real-world applications, and strengthen my problem-solving
                skills.
              </p>
            </Appear>

            <Appear delay={100}>
              <p className="mt-7">
                With hands-on experience in React, JavaScript, Node.js,
                Express.js, and MongoDB, I've developed and deployed four
                full-stack applications. I enjoy understanding how things work,
                solving challenging problems, and continuously improving the
                way I build software.
              </p>
            </Appear>

            {/* Strengths */}
            <ul className="mt-7 space-y-3">
              {strengths.map((point, i) => (
                <li key={point}>
                  <Appear delay={i * 100} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-brand text-accent sm:mt-1">
                      <Check size={14} strokeWidth={3} aria-hidden="true" />
                    </span>
                    <span className="text-base text-ink">{point}</span>
                  </Appear>
                </li>
              ))}
            </ul>

            <Appear delay={100}>
              <p className="mt-7">
                I'm now looking for an opportunity to contribute my skills,
                learn from experienced developers, take on meaningful
                challenges, and grow into a well-rounded software developer.
              </p>
            </Appear>
          </div>

          {/* Profile card with updated image */}
          <Appear
            delay={150}
            className="w-full max-w-md justify-self-center lg:sticky lg:top-28"
          >
            <aside
              aria-label="Quick facts"
              className="overflow-hidden rounded-3xl border border-line bg-card shadow-2xl lg:[animation:about-float_7s_ease-in-out_infinite] motion-reduce:[animation:none]"
            >
              {/* Gradient header */}
              <div
                aria-hidden="true"
                className="h-24 bg-gradient-to-r from-brand to-accent"
              />

              <div className="px-6 pb-7 sm:px-8">
                {/* Profile image */}
                <div className="relative mx-auto -mt-14 flex justify-center">
                  <img
                    src="/images/profile1.png"
                    alt="Sivaraj G."
                    width="112"
                    height="112"
                    loading="lazy"
                    className="h-28 w-28 rounded-2xl border-4 border-card bg-surface object-cover object-top shadow-lg"
                  />
                </div>

                <h3 className="mt-4 text-center text-xl font-bold">
                  Sivaraj G.
                </h3>

                <p className="text-center text-sm text-muted">
                  Full Stack Developer
                </p>

                <p className="mt-1 text-center text-xs text-accent">
                  Quick facts
                </p>

                {/* Facts */}
                <dl className="mt-5 divide-y divide-line">
                  {facts.map((fact) => (
                    <div key={fact.label} className="py-3">
                      <dt className="font-mono text-xs text-accent">
                        {fact.label}
                      </dt>
                      <dd className="mt-1 text-sm font-medium text-ink">
                        {fact.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                {/* Email */}
                {email && (
                  <a
                    href={email.href}
                    className="mt-3 flex items-center justify-center gap-1.5 break-all rounded-xl bg-surface px-4 py-3 text-sm font-semibold text-brand transition-colors hover:bg-brand hover:text-page"
                  >
                    {email.href.replace("mailto:", "")}
                    <ArrowUpRight size={16} className="shrink-0" />
                  </a>
                )}
              </div>
            </aside>
          </Appear>
        </div>

        {/* My journey */}
        <Heading>My path</Heading>

        <ol className="mx-auto max-w-3xl">
          {journey.map((item, i) => (
            <li
              key={item.number}
              className="sticky mb-8 last:mb-0"
              style={{ top: `${6 + i * 1.25}rem` }}
            >
              <Appear delay={i * 80}>
                <div className="relative flex min-h-[15rem] flex-col gap-4 overflow-hidden rounded-3xl border border-line bg-card p-6 shadow-[0_-10px_30px_rgba(0,0,0,0.2)] sm:flex-row sm:gap-8 sm:p-9">
                  <span
                    aria-hidden="true"
                    className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-brand to-accent"
                  />

                  <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-surface font-display text-2xl font-bold text-brand">
                    {item.number}
                  </span>

                  <div>
                    <p className="inline-block rounded-full border border-line px-3 py-1 font-mono text-xs font-semibold text-accent">
                      {item.period}
                    </p>

                    <h4 className="mt-3 text-2xl font-bold">
                      {item.title}
                    </h4>

                    <p className="mt-1 text-sm font-medium text-brand">
                      {item.subtitle}
                    </p>

                    {item.detail && (
                      <p className="mt-1 text-sm font-medium">
                        {item.detail}
                      </p>
                    )}

                    <p className="mt-3 text-sm leading-7 text-muted">
                      {item.description}
                    </p>
                  </div>
                </div>
              </Appear>
            </li>
          ))}
        </ol>

        {/* How I work */}
        <Heading>How I work</Heading>

        <ul className="grid gap-6 md:grid-cols-3">
          {approach.map(({ Icon, title, text }, i) => (
            <li key={title}>
              <Appear delay={i * 120} className="h-full">
                <div className="group h-full rounded-3xl border border-line bg-card p-7 transition duration-300 hover:-translate-y-2 hover:border-brand hover:shadow-xl motion-reduce:transform-none motion-reduce:transition-none">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-surface text-brand transition-colors duration-300 group-hover:bg-brand group-hover:text-page">
                    <Icon size={26} aria-hidden="true" />
                  </span>

                  <h4 className="mt-5 text-lg font-semibold">{title}</h4>

                  <p className="mt-2 text-sm leading-6 text-muted">{text}</p>
                </div>
              </Appear>
            </li>
          ))}
        </ul>

        {/* Currently learning */}
        {learning.length > 0 && (
          <Appear className="mt-20 text-center">
            <h3 className="text-xl font-bold">Currently learning</h3>

            <p className="mt-2 text-sm text-muted">
              I am strengthening these skills through new projects.
            </p>

            <ul className="mt-5 flex flex-wrap justify-center gap-3">
              {learning.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 rounded-full border border-line bg-card px-5 py-2.5 font-mono text-sm font-medium transition duration-300 hover:-translate-y-1 hover:border-accent motion-reduce:transform-none motion-reduce:transition-none"
                >
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full bg-accent"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </Appear>
        )}

        {/* Call to action */}
        <Appear className="mt-20 border-t border-line pt-12 text-center">
          <p className="font-display text-3xl font-bold">What's next?</p>

          <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-muted">
            I am looking for my first role as a full stack developer. Let's
            talk if you have an opening.
          </p>

          <a
            href="#contact"
            className="mt-6 inline-flex items-center gap-1.5 rounded-full bg-brand px-7 py-3 text-sm font-semibold text-page transition-colors duration-300 hover:bg-brand-dark"
          >
            Get in Touch
            <ArrowUpRight size={16} />
          </a>
        </Appear>
      </div>
    </section>
  );
}

export default About;

import { useEffect, useRef, useState } from "react";
import {
  SiHtml5,
  SiCss,
  SiJavascript,
  SiReact,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiFirebase,
  SiGithub,
} from "react-icons/si";

// Edit the percentages here. They are a self-assessment, so keep them honest.
const skills = [
  { name: "HTML5", Icon: SiHtml5, percentage: 90 },
  { name: "CSS3", Icon: SiCss, percentage: 85 },
  { name: "JavaScript", Icon: SiJavascript, percentage: 75 },
  { name: "React.js", Icon: SiReact, percentage: 75 },
  { name: "Tailwind CSS", Icon: SiTailwindcss, percentage: 85 },
  { name: "Node.js", Icon: SiNodedotjs, percentage: 65 },
  { name: "Express.js", Icon: SiExpress, percentage: 65 },
  { name: "MongoDB", Icon: SiMongodb, percentage: 60 },
  { name: "Firebase", Icon: SiFirebase, percentage: 55 },
  { name: "Git & GitHub", Icon: SiGithub, percentage: 75 },
];

function getLevel(percentage) {
  if (percentage >= 80) return "Comfortable";
  if (percentage >= 60) return "Working knowledge";
  return "Still learning";
}

function Skills() {
  const listRef = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(list);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" className="bg-page px-5 py-24 text-ink md:px-10 md:py-28">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center text-5xl font-bold tracking-tight md:text-7xl">
          Skills<span className="text-brand">.</span>
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-center text-muted">
          The tools I use to build web applications. The percentages are my own
          assessment of where I am today.
        </p>

        <ul ref={listRef} className="mt-16 grid gap-x-16 gap-y-9 lg:grid-cols-2">
          {skills.map(({ name, Icon, percentage }, index) => (
            <li key={name} className="group flex items-center gap-4">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-b-[6px] border-line bg-card text-2xl text-brand transition-transform duration-300 group-hover:-translate-y-1">
                <Icon aria-hidden="true" />
              </span>

              <div className="min-w-0 flex-1">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-semibold">{name}</h3>
                  <p className="shrink-0 text-xs text-muted">
                    {getLevel(percentage)}{" "}
                    <span className="ml-1 font-display text-lg font-bold text-ink">
                      {percentage}%
                    </span>
                  </p>
                </div>

                {/* 3D bar */}
                <div
                  className="mt-4 h-4 bg-line pr-0"
                  role="progressbar"
                  aria-label={`${name} self-assessed proficiency`}
                  aria-valuenow={percentage}
                  aria-valuemin={0}
                  aria-valuemax={100}
                >
                  <div
                    className="relative h-full bg-brand transition-[width] duration-1000 ease-out motion-reduce:transition-none"
                    style={{
                      width: inView ? `${percentage}%` : "0%",
                      transitionDelay: `${index * 80}ms`,
                    }}
                  >
                    {/* Top and side faces give the bar its depth */}
                    <span className="absolute bottom-full left-0 h-2 w-full origin-bottom bg-brand opacity-60 [transform:skewX(-45deg)]" />
                    <span className="absolute left-full top-0 h-full w-2 origin-left bg-brand-dark [transform:skewY(-45deg)]" />
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Skills;

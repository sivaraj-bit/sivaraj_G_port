import { useEffect, useState } from "react";
import { ArrowUp, ArrowUpRight, Check, Copy } from "lucide-react";
import { navLinks } from "../data/navLinks";
import { socialLinks } from "../data/socials";

const HEADLINE = "Let's work together";

// Animations used only by the footer
const styles = `
  @keyframes wave {
    0%, 40%, 100% { transform: translateY(0); }
    20% { transform: translateY(-0.25em); }
  }
  @keyframes float-up {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-6px); }
  }
`;

// Current time in India, so recruiters know when you are likely to be awake
function getTime() {
  return new Date().toLocaleTimeString("en-IN", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
  });
}

const underline =
  "bg-gradient-to-r from-brand to-brand bg-[length:0%_2px] bg-left-bottom bg-no-repeat pb-1 transition-[background-size] duration-300 hover:bg-[length:100%_2px]";

function Footer() {
  const [copied, setCopied] = useState(false);
  const [time, setTime] = useState(getTime);
  const year = new Date().getFullYear();
  const email = socialLinks.find((link) => link.name === "Email");
  const emailAddress = email?.href.replace("mailto:", "");

  // Update the clock every 30 seconds
  useEffect(() => {
    const timer = setInterval(() => setTime(getTime()), 30000);
    return () => clearInterval(timer);
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(emailAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked: open the email app instead
      window.location.href = email.href;
    }
  };

  return (
    <footer className="border-t border-line bg-card px-5 text-center text-ink md:px-10">
      <style>{styles}</style>

      <div className="mx-auto max-w-5xl">
        {/* Waving headline */}
        <h2
          aria-label={HEADLINE}
          className="flex flex-wrap justify-center gap-x-[0.3em] pt-20 font-display text-4xl font-bold tracking-tight sm:text-6xl"
        >
          {HEADLINE.split(" ").map((word, w) => (
            <span key={word} aria-hidden="true" className="inline-flex">
              {word.split("").map((letter, i) => (
                <span
                  key={i}
                  className="inline-block motion-reduce:!animate-none"
                  style={{
                    animation: `wave 3s ease-in-out ${(w * 5 + i) * 0.08}s infinite`,
                  }}
                >
                  {letter}
                </span>
              ))}
            </span>
          ))}
        </h2>

        <p className="mx-auto mt-4 max-w-md leading-7 text-muted">
          I am open to entry-level full stack roles.
        </p>

        {/* Email and CV */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          {email && (
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex max-w-full items-center gap-2 rounded-lg border-b-4 border-brand-dark bg-brand px-6 py-3 text-sm font-semibold text-page active:translate-y-1 active:border-b-0"
            >
              <span className="break-all">
                {copied ? "Email copied!" : emailAddress}
              </span>
              {copied ? (
                <Check size={16} className="shrink-0" />
              ) : (
                <Copy size={16} className="shrink-0" />
              )}
            </button>
          )}
          <a
            href="/Sivaraj_G_CV.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-b-4 border-line px-6 py-3 text-sm font-semibold hover:border-brand hover:text-brand"
          >
            View My CV
            <ArrowUpRight size={16} />
          </a>
        </div>

        <p className="mt-6 font-mono text-xs text-muted">
          My local time: {time} (India)
        </p>

        {/* Links */}
        <div className="mt-12 flex flex-col items-center justify-between gap-6 border-t border-line py-8 md:flex-row">
          <nav aria-label="Footer">
            <ul className="flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm font-medium">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className={underline}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <ul className="flex gap-3">
            {socialLinks
              .filter((link) => link.name !== "Resume")
              .map(({ name, href, icon: Icon, external }) => (
                <li key={name}>
                  <a
                    href={href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    aria-label={name}
                    title={name}
                    className="flex h-11 w-11 items-center justify-center rounded-lg border border-b-4 border-line transition-all hover:-translate-y-1 hover:border-brand hover:text-brand"
                  >
                    <Icon size={18} />
                  </a>
                </li>
              ))}
          </ul>
        </div>

        {/* Bottom bar */}
        <div className="flex items-center justify-between gap-4 border-t border-line py-6 text-left text-sm text-muted">
          <p>
            &copy; {year} Sivaraj G. All rights reserved.
          </p>
          <a
            href="#home"
            aria-label="Back to top"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand text-page motion-reduce:!animate-none"
            style={{ animation: "float-up 2s ease-in-out infinite" }}
          >
            <ArrowUp size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

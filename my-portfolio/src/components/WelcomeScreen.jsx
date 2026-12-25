import { useEffect, useLayoutEffect, useRef, useState } from "react";

const STORAGE_KEY = "portfolio-welcome-seen";
const WORD = "Hello";

const SHOW_MS = 3000; // how long the animation plays before closing
const EXIT_MS = 800; // how long the circle takes to close

// Animations used only by this screen
const styles = `
  @keyframes pop-up {
    from { opacity: 0; transform: translateY(40px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes ball-drop {
    0% { opacity: 0; transform: translateY(-60vh); }
    1% { opacity: 1; }
    45% { transform: translateY(0) scale(1.4, 0.6); }
    62% { transform: translateY(-70px) scale(0.9, 1.1); }
    78% { transform: translateY(0) scale(1.2, 0.8); }
    89% { transform: translateY(-20px) scale(1); }
    100% { opacity: 1; transform: translateY(0) scale(1); }
  }
`;

function shouldSkip() {
  try {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return true;
    }
    return sessionStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

function WelcomeScreen() {
  // "show" -> "exit" -> "done"
  const [phase, setPhase] = useState(() => (shouldSkip() ? "done" : "show"));
  const skipButtonRef = useRef(null);
  const isDone = phase === "done";
  const isExit = phase === "exit";

  // Tell the page while the welcome screen is playing, so the hero waits
  useLayoutEffect(() => {
    const root = document.documentElement;
    if (phase === "show") {
      root.dataset.welcome = "playing";
    } else {
      delete root.dataset.welcome;
    }
    return () => {
      delete root.dataset.welcome;
    };
  }, [phase]);

  // Play, then close
  useEffect(() => {
    if (phase === "show") {
      const timer = setTimeout(() => setPhase("exit"), SHOW_MS);
      return () => clearTimeout(timer);
    }

    if (phase === "exit") {
      const timer = setTimeout(() => {
        try {
          sessionStorage.setItem(STORAGE_KEY, "1");
        } catch {
          /* storage unavailable, the screen will simply show again next time */
        }
        setPhase("done");
      }, EXIT_MS);
      return () => clearTimeout(timer);
    }
  }, [phase]);

  // Lock page scrolling while the screen is visible
  useEffect(() => {
    if (isDone) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [isDone]);

  // Keyboard: focus the Skip button, and let Escape skip the screen
  useEffect(() => {
    if (phase !== "show") return;
    skipButtonRef.current?.focus();

    const onKeyDown = (e) => {
      if (e.key === "Escape") setPhase("exit");
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [phase]);

  if (isDone) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Welcome"
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-card px-5 text-center text-ink"
      style={{
        // On exit the screen shrinks into a circle and shows the site
        clipPath: isExit ? "circle(0% at 50% 50%)" : "circle(150% at 50% 50%)",
        transition: `clip-path ${EXIT_MS}ms cubic-bezier(0.76, 0, 0.24, 1)`,
      }}
    >
      <style>{styles}</style>

      {/* Hello, with a ball that bounces in as the full stop */}
      <p
        aria-label={WORD}
        className="flex items-end font-display text-7xl font-bold leading-none sm:text-9xl"
      >
        {WORD.split("").map((letter, index) => (
          <span
            key={index}
            aria-hidden="true"
            className="inline-block"
            style={{
              animation: `pop-up 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) ${index * 90}ms backwards`,
            }}
          >
            {letter}
          </span>
        ))}
        <span
          aria-hidden="true"
          className="mb-[0.1em] ml-[0.08em] inline-block h-[0.18em] w-[0.18em] origin-bottom rounded-full bg-brand"
          style={{ animation: "ball-drop 1.2s ease-in 0.5s backwards" }}
        />
      </p>

      <p
        className="mt-6 text-base text-muted sm:text-xl"
        style={{ animation: "pop-up 0.6s ease-out 1.7s backwards" }}
      >
        I&apos;m <span className="font-semibold text-ink">Sivaraj</span>, a Full
        Stack Developer
      </p>

      <button
        ref={skipButtonRef}
        type="button"
        onClick={() => setPhase("exit")}
        className="absolute bottom-8 right-8 rounded-full border border-line px-5 py-2 text-xs font-medium text-muted transition-colors hover:border-brand hover:text-brand"
      >
        Skip
      </button>
    </div>
  );
}

export default WelcomeScreen;

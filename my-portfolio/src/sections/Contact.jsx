import { useState } from "react";
import emailjs from "@emailjs/browser";
import { ArrowUpRight, Check, Copy, Send } from "lucide-react";
import { socialLinks } from "../data/socials";

// Show only email, GitHub and LinkedIn here (the resume has its own button)
const contactLinks = socialLinks.filter((link) => link.name !== "Resume");
const emailAddress = socialLinks
  .find((link) => link.name === "Email")
  ?.href.replace("mailto:", "");

const MESSAGE_LIMIT = 3000;

// Resting angle of each stamp
const stampAngles = ["-rotate-6", "rotate-3", "-rotate-2"];

function Contact() {
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [messageLength, setMessageLength] = useState(0);
  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(emailAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked: the address is still visible and selectable on the page
      setStatus({
        type: "error",
        message: `Could not copy automatically. My email is ${emailAddress}`,
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    const form = e.currentTarget;
    const formData = new FormData(form);

    // Honeypot: real visitors never see this field, bots usually fill it in
    if (formData.get("company")) {
      form.reset();
      setMessageLength(0);
      return;
    }

    const templateParams = {
      from_name: formData.get("name"),
      from_email: formData.get("email"),
      email: formData.get("email"),
      message: formData.get("message"),
    };

    const serviceID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    // Check EmailJS configuration
    if (!serviceID || !templateID || !publicKey) {
      console.error("Missing EmailJS environment variables:", {
        serviceID: !!serviceID,
        templateID: !!templateID,
        publicKey: !!publicKey,
      });

      setStatus({
        type: "error",
        message:
          "The contact form is not available right now. Please email me directly.",
      });

      return;
    }

    setLoading(true);
    setStatus({ type: "", message: "" });

    try {
      await emailjs.send(serviceID, templateID, templateParams, publicKey);

      setStatus({
        type: "success",
        message: "Thank you! Your message has been sent. I'll reply soon.",
      });

      form.reset();
      setMessageLength(0);
    } catch (error) {
      console.error("EmailJS Error:", error);
      console.error("Error status:", error.status);
      console.error("Error text:", error.text);

      setStatus({
        type: "error",
        message:
          "Sorry, your message could not be sent. Please try again or email me directly.",
      });
    } finally {
      setLoading(false);
    }
  };

  const blank =
    "mx-0 w-full min-w-0 border-b-2 border-dashed border-brand bg-transparent px-1 text-center font-semibold text-brand outline-none placeholder:font-normal placeholder:text-muted focus:border-solid focus:border-accent sm:mx-2 sm:w-64";

  return (
    <section
      id="contact"
      className="overflow-hidden bg-page px-5 py-24 text-ink md:px-10 md:py-28"
    >
      <style>{`@keyframes fly {
        from { transform: translate(0, 0) rotate(0deg); opacity: 1; }
        to { transform: translate(60vw, -420px) rotate(20deg); opacity: 0; }
      }`}</style>

      <div className="mx-auto max-w-4xl">
        <h2 className="text-center text-5xl font-bold tracking-tight md:text-7xl">
          Write to me<span className="text-brand">.</span>
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-center leading-7 text-muted">
          I am looking for an entry-level full stack developer role. Fill in the
          blanks and I will get back to you.
        </p>

        {/* Letter on top of two more sheets, for depth */}
        <div className="relative mt-16">
          <div className="absolute inset-0 translate-y-3 rotate-2 rounded-2xl border border-line bg-surface" />
          <div className="absolute inset-0 translate-y-1 -rotate-1 rounded-2xl border border-line bg-surface" />

          <form
            onSubmit={handleSubmit}
            className="relative rounded-2xl border border-line border-t-8 border-t-brand bg-card p-6 shadow-2xl sm:p-12"
          >
            {/* Honeypot field (hidden from real visitors) */}
            <div className="hidden" aria-hidden="true">
              <label>
                Company
                <input type="text" name="company" tabIndex={-1} autoComplete="off" />
              </label>
            </div>

            <div className="font-display text-xl leading-[2.6] sm:text-3xl sm:leading-[2.4]">
              <p>Hi Sivaraj,</p>
              <p>
                <label htmlFor="contact-name">My name is</label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  placeholder="your name"
                  autoComplete="name"
                  required
                  maxLength={100}
                  className={blank}
                />
              </p>
              <p>
                <label htmlFor="contact-email">and you can reply to</label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  placeholder="your email"
                  autoComplete="email"
                  required
                  maxLength={254}
                  className={blank}
                />
              </p>
              <label htmlFor="contact-message">Here is what I want to say:</label>
            </div>

            {/* Lined paper */}
            <textarea
              id="contact-message"
              name="message"
              placeholder="Type your message here"
              rows="5"
              required
              maxLength={MESSAGE_LIMIT}
              onChange={(e) => setMessageLength(e.target.value.length)}
              className="mt-3 w-full resize-none bg-[repeating-linear-gradient(transparent_0_2.25rem,rgba(127,127,127,0.3)_2.25rem_calc(2.25rem+1px))] bg-local text-base leading-[calc(2.25rem+1px)] text-ink outline-none placeholder:text-muted sm:text-lg sm:leading-[calc(2.25rem+1px)]"
            />
            <p className="mt-2 text-right text-xs text-muted">
              {messageLength} / {MESSAGE_LIMIT}
            </p>

            {status.message && (
              <p
                role={status.type === "error" ? "alert" : "status"}
                className={`mt-3 text-sm leading-6 ${
                  status.type === "success"
                    ? "text-brand"
                    : "text-red-600 dark:text-red-400"
                }`}
              >
                {status.message}
              </p>
            )}

            <div className="relative mt-6 flex justify-end">
              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center gap-2 rounded-lg border-b-4 border-brand-dark bg-brand px-8 py-3.5 text-sm font-semibold text-page active:translate-y-1 active:border-b-0 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading ? "Sending..." : "Send my letter"}
                {!loading && <Send size={16} />}
              </button>

              {/* Paper plane flies away after sending */}
              {status.type === "success" && (
                <Send
                  size={40}
                  aria-hidden="true"
                  className="pointer-events-none absolute right-8 top-0 text-accent [animation:fly_1.6s_ease-in_forwards] motion-reduce:hidden"
                />
              )}
            </div>
          </form>
        </div>

        {/* Contact links as 3D stamps */}
        <ul className="mt-20 grid gap-6 sm:grid-cols-3">
          {contactLinks.map(({ name, href, icon: Icon, external }, i) => (
            <li key={name} className="min-w-0">
              <a
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                className={`flex h-full flex-col items-center rounded-lg border-4 border-dashed border-line bg-card p-5 text-center shadow-xl transition-all duration-300 hover:-translate-y-2 hover:rotate-0 hover:border-brand ${stampAngles[i % stampAngles.length]}`}
              >
                <Icon size={28} className="text-brand" />
                <span className="mt-3 font-semibold">{name}</span>
                <span className="mt-1 break-all text-xs text-muted">
                  {name === "Email"
                    ? emailAddress
                    : href.replace("https://", "").replace("www.", "")}
                </span>
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-wrap justify-center gap-6 text-sm font-semibold">
          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-1.5 hover:text-brand"
          >
            {copied ? <Check size={16} /> : <Copy size={16} />}
            {copied ? "Copied!" : "Copy email"}
          </button>
          <a
            href="/Sivaraj_G_CV.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-brand"
          >
            View My CV
            <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}

export default Contact;

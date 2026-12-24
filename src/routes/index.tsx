import { createFileRoute } from "@tanstack/react-router";

import { LiveSites } from "@/components/live-sites";
import { ProjectIndex } from "@/components/project-index";
import { EMAIL, PROFILES, pageHead } from "@/lib/site";

const Hero = () => (
  <section className="bg-marker text-on-marker">
    <div className="shell grid items-end gap-x-12 gap-y-10 pt-10 pb-14 sm:pt-16 lg:grid-cols-[1fr_auto] lg:pt-24 lg:pb-0">
      <div className="lg:pb-24">
        <h1 className="max-w-[15ch] text-[clamp(2.75rem,7.2vw,5.75rem)] leading-[0.98] font-extrabold tracking-[-0.035em]">
          I build online shops, school systems and developer tools.
        </h1>
        <p className="mt-7 max-w-[46ch] text-lg leading-relaxed sm:text-xl">
          I&apos;m Tenuka, a website developer and systems engineer in Sri
          Lanka. Every project here has a short spec: who it is for, what it had
          to do, and how I built it.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3 font-semibold">
          <a
            href="#projects"
            className="bg-on-marker flex min-h-12 items-center rounded-md px-6 text-white transition-transform hover:-translate-y-0.5 active:translate-y-0"
          >
            See the work
          </a>
          <a
            href={`mailto:${EMAIL}`}
            className="link flex min-h-12 items-center"
          >
            Email me
          </a>
        </div>
      </div>
      <img
        src="/logo.svg"
        alt=""
        width={380}
        height={380}
        className="hidden w-[clamp(18rem,29vw,25rem)] lg:block"
      />
    </div>
  </section>
);

const About = () => (
  <section id="about" className="border-line border-t">
    <div className="shell grid gap-x-16 gap-y-8 py-20 md:grid-cols-[1fr_1.6fr] lg:py-28">
      <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
        About Tenuka
      </h2>
      <div className="max-w-[62ch] space-y-5 text-lg leading-relaxed">
        <p>
          Most of my work is full storefronts, admissions and administration
          systems, and the backend services behind them. I usually write
          TypeScript, React and Go, and deploy on Cloudflare.
        </p>
        <p>
          I pick boring, maintainable solutions over clever ones, and ship small
          reviewed changes instead of large rewrites. I want the last commit to
          be as careful as the first.
        </p>
        <p>
          I&apos;m open to freelance and full-time work, and I work from Sri
          Lanka (UTC+5:30).
        </p>
      </div>
    </div>
  </section>
);

const Contact = () => (
  <footer id="contact" className="bg-marker text-on-marker">
    <div className="shell py-20 lg:py-28">
      <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
        Tell me what you need built
      </h2>
      <p className="mt-4 max-w-[50ch] text-lg leading-relaxed">
        Email is the fastest way to reach me. I reply within a day.
      </p>
      <a
        href={`mailto:${EMAIL}`}
        className="link mt-8 inline-block text-[clamp(1.125rem,4.6vw,3.25rem)] leading-tight font-bold tracking-tight"
      >
        {EMAIL}
      </a>
      <ul className="mt-10 flex flex-wrap gap-x-8 font-medium">
        {PROFILES.map(({ label, href }) => (
          <li key={label}>
            <a
              href={href}
              target="_blank"
              rel="noreferrer"
              className="link flex min-h-11 items-center"
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  </footer>
);

const Home = () => (
  <>
    <main id="main">
      <Hero />
      <LiveSites />
      <ProjectIndex />
      <About />
    </main>
    <Contact />
  </>
);

export const Route = createFileRoute("/")({
  head: () =>
    pageHead({
      title: "Tenuka Omaljith, website developer and systems engineer",
      description:
        "Online shops, school systems and developer tools built by Tenuka Omaljith in Sri Lanka, each with a short interactive spec of what it does and how it was built.",
      path: "/",
    }),
  component: Home,
});

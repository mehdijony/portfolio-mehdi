import { AnimatePresence, motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  ChevronDown,
  Copy,
  Mail,
  MapPin,
  Menu,
  Phone,
  X,
} from "lucide-react";
import { useState, type MouseEvent, type ReactNode } from "react";

type Experience = {
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  technologies: string[];
};

const experiences: Experience[] = [
  {
    company: "Ascendra SwiftRide Autosphere",
    role: "Software Engineer",
    period: "Jan 2026 - Present",
    location: "Hefei, China",
    summary:
      "Engineering scalable backend systems and intelligent automation for an in-house ERP ecosystem.",
    highlights: [
      "Architected Node.js and NestJS services across monolith, microservice, and monorepo environments.",
      "Built an LLM orchestration layer reaching 1.7B+ tokens per month with zero paid API spend.",
      "Deployed private on-premise models for natural-language inventory search and sensitive SaaS data.",
      "Applied Kafka, RabbitMQ, Redis, and read/write separation to improve reliability and response time.",
    ],
    technologies: ["NestJS", "TypeScript", "Kafka", "Redis", "AWS", "LLM Agents"],
  },
  {
    company: "Prime Tech Solution Limited",
    role: "Node.js Backend Developer",
    period: "Feb 2024 - Dec 2025",
    location: "Dhaka, Bangladesh",
    summary:
      "Delivered public-sector learning infrastructure, social systems, and a multi-tenant SaaS redesign.",
    highlights: [
      "Implemented live chat and video calling with WebRTC and Socket.io for the ICT Ministry EDGE platform.",
      "Developed FastAPI social microservices and a NestJS real-time notification service for a chess platform.",
      "Built AI-driven content curation and adaptive ad generation from engagement and attention signals.",
      "Redesigned a legacy TMS monolith into a scalable, isolated multi-tenant SaaS architecture.",
    ],
    technologies: ["Node.js", "FastAPI", "WebRTC", "Firebase", "Laravel", "Docker"],
  },
  {
    company: "Isbah IT",
    role: "Software Engineer",
    period: "Aug 2023 - Jan 2024",
    location: "Dhaka, Bangladesh",
    summary:
      "Built and operated full-stack business applications with careful API and data architecture.",
    highlights: [
      "Delivered Laravel, Vue, and Express applications using SOLID and clean-code practices.",
      "Designed SQL and NoSQL schemas for complex business logic and reporting.",
      "Resolved critical production issues and maintained 99%+ client platform uptime.",
    ],
    technologies: ["Laravel", "Vue.js", "Express", "SQL", "NoSQL"],
  },
  {
    company: "MapleIT Firm",
    role: "Full-Stack Developer",
    period: "Mar 2023 - Aug 2023",
    location: "Dhaka, Bangladesh",
    summary:
      "Shipped an end-to-end commerce platform across web, API, payments, and data layers.",
    highlights: [
      "Built responsive, accessible interfaces from product designs with React and Next.js.",
      "Developed REST APIs, payment integrations, and server-side business workflows.",
      "Improved release stability with unit and integration test coverage.",
    ],
    technologies: ["React", "Next.js", "NestJS", "MongoDB", "Payments"],
  },
  {
    company: "Loop Freight",
    role: "Junior Software Engineer",
    period: "Dec 2021 - Feb 2023",
    location: "Dhaka, Bangladesh",
    summary:
      "Helped architect a microservice trucking platform handling high-volume freight operations.",
    highlights: [
      "Built truck, vendor, driver, compliance, and bidding-based allocation services.",
      "Designed PostgreSQL schemas for thousands of daily operational transactions.",
      "Delivered auditable Firebase notifications and Google Maps asset-tracking services.",
    ],
    technologies: ["NestJS", "PostgreSQL", "RabbitMQ", "Redis", "Docker"],
  },
  {
    company: "Moda Furnishing",
    role: "Software Engineer",
    period: "Feb 2021 - Jul 2021",
    location: "Hefei, China",
    summary:
      "Maintained a secure e-commerce marketplace and improved its performance and discoverability.",
    highlights: [
      "Owned website hardening, access controls, backups, and vulnerability monitoring.",
      "Improved site speed and experience through regular optimisation and feature delivery.",
    ],
    technologies: ["PHP", "WordPress", "Security", "E-commerce"],
  },
];

const projects = [
  {
    index: "01",
    title: "Zero-cost LLM infrastructure",
    description:
      "A unified orchestration layer across OpenAI, Claude, and Gemini free tiers, built for high-volume intelligent automation without vendor lock-in or paid inference.",
    outcome: "1.7B+ tokens / month",
    tags: ["LLM orchestration", "AI agents", "On-premise models"],
  },
  {
    index: "02",
    title: "EDGE live learning platform",
    description:
      "Real-time training infrastructure for a government-funded upskilling platform, including concurrent chat, video calling, deployment, and technical documentation.",
    outcome: "Production public-sector delivery",
    tags: ["WebRTC", "Socket.io", "Node.js"],
  },
  {
    index: "03",
    title: "Intelligent social platform",
    description:
      "Microservice social APIs, real-time notifications, personalised feeds, and dynamic ad creative informed by views, likes, sessions, and attention patterns.",
    outcome: "Real-time + AI personalisation",
    tags: ["FastAPI", "NestJS", "Firebase"],
  },
  {
    index: "04",
    title: "Freight operations at scale",
    description:
      "A distributed trucking platform spanning identity verification, bidding-based allocation, geolocation, notifications, reporting, and operational analytics.",
    outcome: "Thousands of daily transactions",
    tags: ["Microservices", "PostgreSQL", "RabbitMQ"],
  },
];

const skillGroups = [
  {
    number: "01",
    title: "Backend & APIs",
    skills: "Node.js, NestJS, Express, FastAPI, Laravel, REST, GraphQL, WebRTC, Socket.io",
  },
  {
    number: "02",
    title: "Data & messaging",
    skills: "PostgreSQL, MySQL, MongoDB, DynamoDB, Redis, Kafka, RabbitMQ, Firebase",
  },
  {
    number: "03",
    title: "Architecture",
    skills: "Microservices, event-driven systems, DDD, clean architecture, multi-tenant SaaS, SOLID",
  },
  {
    number: "04",
    title: "Cloud & delivery",
    skills: "AWS, Docker, Kubernetes, GitHub Actions, CI/CD, Swagger, Postman, Metabase",
  },
  {
    number: "05",
    title: "AI engineering",
    skills: "LLM agents, RAG, model orchestration, OpenAI, Claude, Gemini, on-premise deployment",
  },
  {
    number: "06",
    title: "Product surfaces",
    skills: "TypeScript, JavaScript, React, Next.js, Vue.js, Tailwind CSS, accessible UI",
  },
];

function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function FlipIn({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28, rotateX: 16, transformPerspective: 900 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0, transformPerspective: 900 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      style={{ transformOrigin: "50% 0%" }}
    >
      {children}
    </motion.div>
  );
}

function TiltCard({
  children,
  className = "",
  intensity = 6,
}: {
  children: ReactNode;
  className?: string;
  intensity?: number;
}) {
  const rotateX = useSpring(0, { stiffness: 220, damping: 22 });
  const rotateY = useSpring(0, { stiffness: 220, damping: 22 });

  const handleMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    rotateY.set(px * intensity * 2);
    rotateX.set(-py * intensity * 2);
  };

  const reset = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <div className={className} style={{ perspective: 1000 }} onMouseMove={handleMove} onMouseLeave={reset}>
      <motion.div style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}>{children}</motion.div>
    </div>
  );
}

function SectionLabel({ number, children }: { number: string; children: ReactNode }) {
  return (
    <div className="mb-10 flex items-center gap-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-zinc-500 md:mb-14">
      <span className="font-mono text-lime-400">/{number}</span>
      <span>{children}</span>
      <span className="h-px flex-1 bg-white/10" />
    </div>
  );
}

function GithubMark({ size = 19 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.58 2 12.24c0 4.52 2.87 8.36 6.84 9.72.5.1.68-.22.68-.49v-1.9c-2.78.62-3.37-1.21-3.37-1.21-.45-1.19-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.35 1.12 2.92.86.09-.66.35-1.12.64-1.37-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.4 9.4 0 0 1 12 6.97a9.4 9.4 0 0 1 2.5.34c1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9v2.8c0 .27.18.59.69.49A10.23 10.23 0 0 0 22 12.24C22 6.58 17.52 2 12 2Z" />
    </svg>
  );
}

function LinkedinMark({ size = 19 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M5.37 3.5A2.37 2.37 0 1 1 5.36 8.24a2.37 2.37 0 0 1 0-4.74ZM3.32 9.98h4.1V21h-4.1V9.98Zm6.75 0H14v1.51h.06c.54-1.02 1.87-2.1 3.84-2.1 4.11 0 4.87 2.7 4.87 6.22V21h-4.1v-4.78c0-1.14-.02-2.61-1.59-2.61-1.59 0-1.84 1.24-1.84 2.53V21h-4.1V9.98h-1.07Z" />
    </svg>
  );
}

function HeroScene() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 55, damping: 18 });
  const sy = useSpring(my, { stiffness: 55, damping: 18 });

  const bgX = useTransform(sx, (v) => v * -20);
  const bgY = useTransform(sy, (v) => v * -12);
  const gridX = useTransform(sx, (v) => v * -36);
  const gridY = useTransform(sy, (v) => v * -22);
  const cubeX = useTransform(sx, (v) => v * 46);
  const cubeY = useTransform(sy, (v) => v * 30);
  const rotY = useTransform(sx, (v) => v * 6);
  const rotX = useTransform(sy, (v) => v * -4);

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    mx.set((event.clientX - rect.left) / rect.width - 0.5);
    my.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <section
      id="top"
      onMouseMove={handleMouseMove}
      className="relative flex min-h-[100svh] items-end overflow-hidden"
    >
      <motion.div className="absolute inset-0" style={{ x: bgX, y: bgY }}>
        <motion.div
          className="h-full w-full bg-cover bg-[65%_center] md:bg-center"
          style={{ backgroundImage: "url('/images/backend-workspace.jpg')" }}
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
        />
      </motion.div>
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,5,5,.98)_0%,rgba(5,5,5,.85)_38%,rgba(5,5,5,.22)_76%,rgba(5,5,5,.35)_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(0deg,#0a0a0a_0%,transparent_35%,rgba(0,0,0,.25)_100%)]" />
      <motion.div className="hero-grid absolute inset-0 opacity-20" style={{ x: gridX, y: gridY }} />

      <motion.div className="cube-scene absolute right-[9%] top-[26%] hidden lg:block" style={{ x: cubeX, y: cubeY }}>
        <div className="cube-glow" />
        <div className="cube" aria-hidden="true">
          <div className="cube-face" style={{ transform: "translateZ(55px)" }}>MJ</div>
          <div className="cube-face" style={{ transform: "rotateY(90deg) translateZ(55px)" }}>TS</div>
          <div className="cube-face" style={{ transform: "rotateY(180deg) translateZ(55px)" }}>{"</>"}</div>
          <div className="cube-face" style={{ transform: "rotateY(-90deg) translateZ(55px)" }}>AI</div>
          <div className="cube-face" style={{ transform: "rotateX(90deg) translateZ(55px)" }}>1.7B</div>
          <div className="cube-face" style={{ transform: "rotateX(-90deg) translateZ(55px)" }}>$0</div>
        </div>
      </motion.div>

      <motion.div
        className="relative mx-auto w-full max-w-[1440px] px-5 pb-12 pt-32 sm:px-8 md:pb-16 lg:px-12 lg:pb-14"
        style={{ rotateX: rotX, rotateY: rotY, transformStyle: "preserve-3d" }}
      >
        <div style={{ transform: "translateZ(34px)" }}>
          <motion.div
            className="mb-7 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-zinc-300"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.45, duration: 0.7 }}
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-lime-300" />
            Software Engineer / Hefei, China
          </motion.div>
        </div>

        <div style={{ transform: "translateZ(56px)" }}>
          <motion.h1
            className="max-w-6xl text-[clamp(4.2rem,11.4vw,10.8rem)] font-semibold leading-[0.76] tracking-[-0.075em]"
            initial={{ opacity: 0, y: 55 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="block">Mehdi</span>
            <span className="block text-lime-300">Hassan Jony.</span>
          </motion.h1>
        </div>

        <div style={{ transform: "translateZ(22px)" }}>
          <motion.div
            className="mt-9 flex max-w-4xl flex-col gap-7 border-t border-white/25 pt-6 md:flex-row md:items-end md:justify-between"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.72, duration: 0.8 }}
          >
            <p className="max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg">
              I architect backend platforms, distributed systems, and AI products that stay fast, secure, and useful at scale.
            </p>
            <div className="flex shrink-0 items-center gap-3">
              <a href="#work" className="inline-flex items-center gap-3 bg-lime-300 px-5 py-3.5 text-sm font-semibold text-black transition-all hover:-translate-y-0.5 hover:bg-white hover:shadow-[0_16px_36px_-12px_rgba(190,242,100,.55)]">
                Explore my work <ArrowDown size={16} />
              </a>
              <a href="https://github.com/mehdijony" target="_blank" rel="noreferrer" className="grid h-12 w-12 place-items-center border border-white/25 transition-all hover:-translate-y-0.5 hover:border-white hover:bg-white hover:text-black" aria-label="GitHub profile">
                <GithubMark size={18} />
              </a>
            </div>
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        className="absolute bottom-8 right-8 hidden items-center gap-3 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500 lg:flex"
        animate={{ y: [0, 7, 0] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
      >
        Scroll to inspect <ArrowDown size={14} />
      </motion.div>
    </section>
  );
}

export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openExperience, setOpenExperience] = useState(0);
  const [copied, setCopied] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText("shoyshab@gmail.com");
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = "mailto:shoyshab@gmail.com";
    }
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#0a0a0a] text-[#f2f0e9] selection:bg-lime-300 selection:text-black">
      <motion.div
        className="fixed left-0 top-0 z-[100] h-[2px] origin-left bg-lime-300"
        style={{ scaleX: progress }}
      />

      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-black/25 backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <a href="#top" className="group flex items-center gap-3" aria-label="Mehdi Hassan Jony, home">
            <span className="grid h-9 w-9 place-items-center bg-lime-300 font-mono text-sm font-bold text-black transition-transform group-hover:rotate-6">
              MJ
            </span>
            <span className="hidden text-sm font-semibold tracking-tight sm:block">Mehdi Hassan Jony</span>
          </a>

          <nav className="hidden items-center gap-8 text-xs font-medium uppercase tracking-[0.16em] text-zinc-300 md:flex" aria-label="Main navigation">
            <a className="nav-link" href="#work">Work</a>
            <a className="nav-link" href="#experience">Experience</a>
            <a className="nav-link" href="#capabilities">Capabilities</a>
            <a className="nav-link" href="#about">About</a>
          </nav>

          <a
            href="mailto:shoyshab@gmail.com"
            className="hidden items-center gap-2 border border-white/20 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] transition-colors hover:border-lime-300 hover:bg-lime-300 hover:text-black md:flex"
          >
            Let&apos;s talk <ArrowUpRight size={14} />
          </a>

          <button
            className="grid h-10 w-10 place-items-center border border-white/15 md:hidden"
            onClick={() => setMenuOpen((value) => !value)}
            aria-expanded={menuOpen}
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col justify-center bg-[#0a0a0a] px-6 pt-20 md:hidden"
            initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
            exit={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] }}
          >
            <nav className="flex flex-col text-4xl font-medium tracking-tight">
              {[
                ["01", "Work", "#work"],
                ["02", "Experience", "#experience"],
                ["03", "Capabilities", "#capabilities"],
                ["04", "About", "#about"],
              ].map(([number, label, href]) => (
                <a key={label} href={href} onClick={() => setMenuOpen(false)} className="flex items-center gap-5 border-b border-white/10 py-5">
                  <span className="font-mono text-xs text-lime-300">{number}</span>{label}
                </a>
              ))}
            </nav>
            <a href="mailto:shoyshab@gmail.com" className="mt-10 flex items-center gap-2 text-lime-300">
              shoyshab@gmail.com <ArrowUpRight size={18} />
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        <HeroScene />

        <section className="border-y border-white/10 bg-[#0a0a0a] py-24 md:py-36">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
            <Reveal className="grid gap-12 lg:grid-cols-[0.8fr_2fr] lg:gap-20">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-lime-300">Engineering philosophy</p>
              <div>
                <h2 className="max-w-5xl text-4xl font-medium leading-[1.08] tracking-[-0.04em] sm:text-6xl lg:text-7xl">
                  Build the system behind the experience. <span className="text-zinc-600">Then make it disappear.</span>
                </h2>
                <div className="mt-14 grid gap-10 border-t border-white/10 pt-8 sm:grid-cols-3">
                  <div>
                    <div className="font-mono text-4xl text-lime-300 sm:text-5xl">5+</div>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-500">Years delivering production software</p>
                  </div>
                  <div>
                    <div className="font-mono text-4xl text-lime-300 sm:text-5xl">1.7B+</div>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-500">LLM tokens orchestrated each month</p>
                  </div>
                  <div>
                    <div className="font-mono text-4xl text-lime-300 sm:text-5xl">$0</div>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-500">Monthly paid inference cost achieved</p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="work" className="bg-[#efeee8] py-24 text-[#111] md:py-36">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
            <FlipIn>
              <div className="mb-12 flex items-end justify-between border-b border-black/20 pb-6 md:mb-16">
                <div>
                  <p className="mb-4 font-mono text-xs uppercase tracking-[0.18em] text-zinc-500">/01 Selected systems</p>
                  <h2 className="text-5xl font-semibold tracking-[-0.055em] sm:text-7xl">Work with weight.</h2>
                </div>
                <p className="hidden max-w-xs text-sm leading-relaxed text-zinc-600 md:block">A selection of production systems where architecture translated into measurable outcomes.</p>
              </div>
            </FlipIn>

            <div>
              {projects.map((project, index) => (
                <FlipIn key={project.title}>
                  <TiltCard intensity={4}>
                    <article className="project-row group relative grid gap-5 border-b border-black/15 py-9 [transform-style:preserve-3d] md:grid-cols-[80px_1.15fr_1fr] md:gap-8 md:py-12">
                      <span className="font-mono text-xs text-zinc-500" style={{ transform: "translateZ(18px)" }}>{project.index}</span>
                      <div>
                        <h3 className="text-2xl font-semibold tracking-[-0.03em] transition-transform duration-300 group-hover:translate-x-2 sm:text-3xl" style={{ transform: "translateZ(22px)" }}>{project.title}</h3>
                        <p className="mt-4 max-w-xl text-sm leading-7 text-zinc-600 sm:text-base">{project.description}</p>
                      </div>
                      <div className="flex flex-col justify-between gap-8 md:items-end md:text-right" style={{ transform: "translateZ(32px)" }}>
                        <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-zinc-900">{project.outcome}</p>
                        <p className="text-xs uppercase tracking-[0.14em] text-zinc-500">{project.tags.join(" / ")}</p>
                      </div>
                      <motion.span
                        className="absolute bottom-0 left-0 h-[2px] bg-black"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${28 + index * 12}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2 }}
                      />
                    </article>
                  </TiltCard>
                </FlipIn>
              ))}
            </div>
          </div>
        </section>

        <section id="experience" className="py-24 md:py-36">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
            <SectionLabel number="02">Career trajectory</SectionLabel>
            <div className="grid gap-14 lg:grid-cols-[0.72fr_1.55fr] lg:gap-24">
              <Reveal>
                <div className="lg:sticky lg:top-32">
                  <h2 className="text-5xl font-semibold tracking-[-0.055em] sm:text-7xl">Built in the real world.</h2>
                  <p className="mt-7 max-w-md leading-7 text-zinc-400">From commerce and freight to public-sector platforms, SaaS, and AI automation. Every role added another layer of scale.</p>
                </div>
              </Reveal>

              <Reveal>
                <div className="border-t border-white/15">
                  {experiences.map((experience, index) => {
                    const isOpen = openExperience === index;
                    return (
                      <div key={experience.company} className="border-b border-white/15">
                        <button
                          className="group grid w-full gap-4 py-7 text-left sm:grid-cols-[1fr_auto] sm:items-start"
                          onClick={() => setOpenExperience(isOpen ? -1 : index)}
                          aria-expanded={isOpen}
                        >
                          <div>
                            <div className="flex items-center gap-3">
                              <h3 className="text-xl font-medium tracking-[-0.02em] transition-colors group-hover:text-lime-300 sm:text-2xl">{experience.company}</h3>
                              <ChevronDown size={17} className={`text-zinc-500 transition-transform ${isOpen ? "rotate-180 text-lime-300" : ""}`} />
                            </div>
                            <p className="mt-1.5 text-sm text-zinc-500">{experience.role} / {experience.location}</p>
                          </div>
                          <span className="font-mono text-xs text-zinc-500 sm:pt-2">{experience.period}</span>
                        </button>
                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                              className="overflow-hidden"
                            >
                              <div className="grid gap-7 pb-9 md:grid-cols-[0.7fr_1fr]">
                                <div>
                                  <p className="max-w-md text-sm leading-7 text-zinc-400">{experience.summary}</p>
                                  <div className="mt-6 flex flex-wrap gap-x-4 gap-y-2 font-mono text-[10px] uppercase tracking-[0.12em] text-lime-300">
                                    {experience.technologies.map((technology) => <span key={technology}>{technology}</span>)}
                                  </div>
                                </div>
                                <ul className="space-y-3">
                                  {experience.highlights.map((highlight) => (
                                    <li key={highlight} className="flex gap-3 text-sm leading-6 text-zinc-300">
                                      <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-lime-300" />
                                      {highlight}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <section id="capabilities" className="border-y border-white/10 bg-[#10110f] py-24 md:py-36">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
            <SectionLabel number="03">Technical capabilities</SectionLabel>
            <Reveal className="max-w-5xl">
              <h2 className="text-5xl font-semibold tracking-[-0.055em] sm:text-7xl">Across the stack.<br /><span className="text-zinc-600">Deep at the core.</span></h2>
            </Reveal>
            <div className="mt-16 grid border-t border-white/15 md:grid-cols-2 lg:mt-24 lg:grid-cols-3">
              {skillGroups.map((group, index) => (
                <FlipIn key={group.title}>
                  <TiltCard intensity={7}>
                    <div className={`min-h-56 border-b border-white/15 py-8 [transform-style:preserve-3d] md:px-7 ${index % 2 === 0 ? "md:border-r" : ""} lg:border-r lg:px-8 ${index % 3 === 2 ? "lg:border-r-0" : ""}`}>
                      <span className="font-mono text-xs text-lime-300" style={{ transform: "translateZ(26px)" }}>{group.number}</span>
                      <h3 className="mt-10 text-xl font-medium" style={{ transform: "translateZ(20px)" }}>{group.title}</h3>
                      <p className="mt-4 max-w-sm text-sm leading-7 text-zinc-500" style={{ transform: "translateZ(10px)" }}>{group.skills}</p>
                    </div>
                  </TiltCard>
                </FlipIn>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="bg-[#efeee8] py-24 text-[#111] md:py-36">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
            <div className="grid gap-16 lg:grid-cols-[0.75fr_1.5fr] lg:gap-24">
              <Reveal>
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-zinc-500">/04 Beyond the code</p>
              </Reveal>
              <Reveal>
                <h2 className="max-w-5xl text-4xl font-medium leading-[1.1] tracking-[-0.045em] sm:text-6xl">
                  Cyber security foundations. International perspective. <span className="text-zinc-400">A bias for dependable systems.</span>
                </h2>
                <p className="mt-9 max-w-3xl text-base leading-8 text-zinc-600 sm:text-lg">
                  I hold an M.Sc. in Computer Science & Technology with a Cyber Security focus from Hefei University of Technology, completed as a Chinese Government Scholarship recipient. I work across English, Bengali, and Mandarin to connect product needs with disciplined engineering.
                </p>
                <div className="mt-14 grid gap-8 border-t border-black/15 pt-8 sm:grid-cols-2">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.16em] text-zinc-500">Education</p>
                    <h3 className="mt-4 text-lg font-semibold">M.Sc. Computer Science & Technology</h3>
                    <p className="mt-1 text-sm text-zinc-600">Cyber Security / HFUT, China / 2018-2021</p>
                    <h3 className="mt-6 text-lg font-semibold">B.Sc. Computer Science & Engineering</h3>
                    <p className="mt-1 text-sm text-zinc-600">Green University, Bangladesh / 2013-2017</p>
                  </div>
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.16em] text-zinc-500">Languages</p>
                    <div className="mt-4 space-y-3 text-sm text-zinc-700">
                      <p><strong className="text-black">English</strong> / Professional, IELTS</p>
                      <p><strong className="text-black">Bengali</strong> / Native</p>
                      <p><strong className="text-black">Mandarin</strong> / Intermediate, HSK 4</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <section id="contact" className="relative overflow-hidden py-24 md:py-36">
          <div className="contact-glow absolute inset-0" />
          <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
            <Reveal>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-lime-300">Available for meaningful systems work</p>
              <TiltCard intensity={4}>
                <h2 className="mt-7 max-w-6xl text-[clamp(3.5rem,9vw,9rem)] font-semibold leading-[0.84] tracking-[-0.07em]" style={{ transform: "translateZ(24px)" }}>
                  Let&apos;s build what&apos;s next.
                </h2>
              </TiltCard>
              <div className="mt-12 flex flex-col gap-8 border-t border-white/15 pt-8 md:flex-row md:items-center md:justify-between">
                <div className="flex flex-wrap gap-3">
                  <a href="mailto:shoyshab@gmail.com" className="inline-flex items-center gap-3 bg-lime-300 px-5 py-3.5 text-sm font-semibold text-black transition-colors hover:bg-white">
                    <Mail size={17} /> Start a conversation
                  </a>
                  <button onClick={copyEmail} className="inline-flex items-center gap-3 border border-white/20 px-5 py-3.5 text-sm font-medium transition-colors hover:border-white hover:bg-white hover:text-black">
                    {copied ? <Check size={17} /> : <Copy size={17} />} {copied ? "Email copied" : "Copy email"}
                  </button>
                </div>
                <div className="flex items-center gap-3">
                  <a href="https://www.linkedin.com/in/mehdihassanjony" target="_blank" rel="noreferrer" className="social-link" aria-label="LinkedIn"><LinkedinMark /></a>
                  <a href="https://github.com/mehdijony" target="_blank" rel="noreferrer" className="social-link" aria-label="GitHub"><GithubMark /></a>
                  <a href="tel:+8615850507822" className="social-link" aria-label="Phone"><Phone size={18} /></a>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 py-8">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-4 px-5 text-xs text-zinc-500 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-12">
          <p>(c) {new Date().getFullYear()} Mehdi Hassan Jony</p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <span className="flex items-center gap-2"><MapPin size={13} /> Hefei, Anhui, China</span>
            <a href="mailto:shoyshab@gmail.com" className="transition-colors hover:text-lime-300">shoyshab@gmail.com</a>
          </div>
          <a href="#top" className="flex items-center gap-2 uppercase tracking-[0.14em] transition-colors hover:text-lime-300">Back to top <ArrowDown className="rotate-180" size={13} /></a>
        </div>
      </footer>
    </div>
  );
}
import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform, AnimatePresence } from "motion/react";
import { ArrowUpRight, Github, Linkedin, Mail, MapPin, FileText, Sparkles, Command, Search, Filter, Share2, Copy } from "lucide-react";
import { NAV, SKILLS, PROJECTS, EXPERIENCE, ACHIEVEMENTS, CERTIFICATIONS } from "./data";
import { CanvasBackground } from "../3d/CanvasBackground";
import { HeroScene } from "../3d/HeroScene";
import { MusicPlayer } from "../layout/MusicPlayer";
import { Navbar } from "../layout/Navbar";
import { ContactForm } from "../sections/ContactForm";
import { InteractiveTerminal } from "../sections/InteractiveTerminal";
import Typewriter from "typewriter-effect";
import { useTheme } from "../layout/ThemeProvider";
import { Sun, Moon, Menu, X, Code2, Eye } from "lucide-react";
import { FaJava } from "react-icons/fa6";
import { SiTypescript, SiJavascript, SiPython, SiReact, SiFramer, SiTailwindcss, SiGreensock, SiNodedotjs, SiExpress, SiFastapi, SiDjango, SiTensorflow, SiScikitlearn, SiMongodb, SiPostgresql, SiMysql, SiGooglecloud, SiVercel, SiSupabase, SiFirebase, SiGit, SiGithub, SiFigma, SiN8N } from "react-icons/si";
import { AchievementCard } from "./AchievementCard";
import { CertificateCard } from "./CertificateCard";
import { AwardModal, type AwardItem } from "./AwardModal";

/* ---------- Cursor ---------- */
function FluidCursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 250, damping: 28, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 250, damping: 28, mass: 0.6 });
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const el = e.target as HTMLElement | null;
      setHovering(!!el?.closest("a,button,[data-magnet]"));
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, [x, y]);

  return (
    <>
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[100] hidden md:block"
        style={{ x: sx, y: sy, translateX: "-50%", translateY: "-50%" }}
      >
        <motion.div
          animate={{ scale: hovering ? 2.6 : 1, opacity: hovering ? 0.5 : 0.9 }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
          className="h-3 w-3 rounded-full bg-primary shadow-[0_0_24px_var(--primary)]"
        />
      </motion.div>
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[99] hidden md:block"
        style={{ x, y, translateX: "-50%", translateY: "-50%" }}
      >
        <motion.div
          animate={{ scale: hovering ? 1.6 : 1, opacity: hovering ? 0.6 : 0.25 }}
          transition={{ type: "spring", stiffness: 120, damping: 18 }}
          className="h-10 w-10 rounded-full border border-primary/60"
        />
      </motion.div>
    </>
  );
}

/* ---------- Aurora background ---------- */
function Aurora() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden grain">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,theme(colors.slate.800)/40,transparent_60%)]" />
      <motion.div
        className="absolute -top-1/3 left-1/2 h-[80vh] w-[80vh] -translate-x-1/2 rounded-full blur-[120px] opacity-60 animate-aurora"
        style={{ background: "var(--gradient-aurora)" }}
      />
      <motion.div
        className="absolute bottom-[-20%] left-[-10%] h-[60vh] w-[60vh] rounded-full blur-[140px] opacity-40 animate-aurora"
        style={{ background: "radial-gradient(circle, oklch(0.75 0.18 320 / 0.7), transparent 60%)" }}
      />
      <motion.div
        className="absolute top-[30%] right-[-10%] h-[50vh] w-[50vh] rounded-full blur-[120px] opacity-40 animate-aurora"
        style={{ background: "radial-gradient(circle, oklch(0.75 0.18 260 / 0.7), transparent 60%)" }}
      />
      {/* subtle grid */}
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage:
            "radial-gradient(ellipse at center, black 30%, transparent 75%)",
        }}
      />
    </div>
  );
}

/* ---------- Preloader ---------- */
function Preloader() {
  const [done, setDone] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setDone(true), 1600);
    return () => clearTimeout(t);
  }, []);
  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[200] flex items-center justify-center bg-background"
        >
          <div className="flex flex-col items-center gap-6">
            <motion.div
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="glass-panel flex h-16 w-16 items-center justify-center rounded-full"
            >
              <span className="font-serif text-2xl italic text-gradient">V</span>
            </motion.div>
            <div className="relative h-[2px] w-56 overflow-hidden rounded-full bg-muted">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "100%" }}
                transition={{ duration: 1.4, ease: [0.65, 0, 0.35, 1] }}
                className="absolute inset-y-0 w-1/2 aurora-bg"
              />
            </div>
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
              VINOTH V
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ---------- Nav ---------- */
function TopNav({ active }: { active: string }) {
  const { theme, setTheme } = useTheme();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0}}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1.6, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="fixed left-1/2 top-5 z-[100] w-[95%] max-w-4xl -translate-x-1/2"
    >
      <div className={`glass-panel flex flex-col overflow-hidden shadow-[var(--shadow-elegant)] ${isMobileMenuOpen ? "rounded-[2rem]" : "rounded-full"}`}>
        <div className="flex items-center justify-between gap-3 pl-4 pr-3 py-2.5">
          <div className="flex items-center">
            <a href="#hero" className="mr-1 flex items-center gap-1 px-4 py-1" onClick={() => setIsMobileMenuOpen(false)}>
              <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-[#80A2FA] via-[#A894F9] to-[#EAA1FC] text-[15px] font-bold text-black shadow-[0_0_15px_rgba(168,148,249,0.5)]">V</span>
              <div className="hidden flex-col leading-none sm:flex">
                <span className="text-[15px] font-semibold tracking-wider text-foreground">Vinoth </span>
              </div>
            </a>
            
            <div className="mx-3 hidden h-8 w-[1px] bg-white/10 md:block" />
            
            <div className="hidden items-center gap-1 md:flex">
              {NAV.slice(1).map((n) => (
                <a
                  key={n.id}
                  href={`#${n.id}`}
                  data-magnet
                  className={`relative rounded-full px-4 py-2 text-[11px] font-medium uppercase tracking-widest transition-colors ${
                    active === n.id ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {active === n.id && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 -z-10 rounded-full bg-primary/15 ring-1 ring-primary/30"
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                  {n.label}
                </a>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="grid h-9 w-9 place-items-center rounded-full bg-white/5 hover:bg-white/10 transition-colors border border-white/10"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? <Sun className="h-4 w-4 text-muted-foreground" /> : <Moon className="h-4 w-4 text-muted-foreground" />}
            </button>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="grid h-9 w-9 place-items-center rounded-full bg-white/5 hover:bg-white/10 transition-colors border border-border md:hidden"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="h-4 w-4 text-foreground" /> : <Menu className="h-4 w-4 text-foreground" />}
            </button>

            <a
              href="#contact"
              data-magnet
              className="hidden items-center gap-1.5 rounded-full bg-gradient-to-r from-[#63E2FF] to-[#3B82F6] px-6 py-2.5 text-xs font-bold text-black shadow-[0_0_20px_rgba(99,226,255,0.4)] transition-transform hover:scale-[1.03] md:inline-flex"
            >
              Let's talk <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="md:hidden border-t border-border/50"
            >
              <div className="flex flex-col gap-2 p-4">
                {NAV.slice(1).map((n) => (
                  <a
                    key={n.id}
                    href={`#${n.id}`}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`rounded-lg px-4 py-3 text-sm font-medium uppercase tracking-widest transition-colors ${
                      active === n.id ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-white/5 hover:text-foreground"
                    }`}
                  >
                    {n.label}
                  </a>
                ))}
                <a
                  href="#contact"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="mt-2 flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#63E2FF] to-[#3B82F6] px-4 py-3 text-sm font-bold text-black shadow-[0_0_20px_rgba(99,226,255,0.4)]"
                >
                  Let's talk <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
}

/* ---------- Magnetic Button ---------- */
function MagneticButton({
  children,
  href,
  variant = "primary",
  icon,
  target,
}: {
  children: React.ReactNode;
  href: string;
  variant?: "primary" | "ghost";
  icon?: React.ReactNode;
  target?: string;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 15 });
  const sy = useSpring(y, { stiffness: 200, damping: 15 });

  const onMove = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width / 2) * 0.25);
    y.set((e.clientY - r.top - r.height / 2) * 0.25);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.a
      ref={ref}
      href={href}
      target={target}
      data-magnet
      onPointerMove={onMove}
      onPointerLeave={reset}
      style={{ x: sx, y: sy }}
      className={
        variant === "primary"
          ? "group inline-flex items-center gap-2 rounded-full aurora-bg px-6 py-3 text-sm font-medium text-primary-foreground shadow-[var(--shadow-glow)] transition-shadow hover:shadow-[0_0_80px_-10px_var(--primary)]"
          : "group inline-flex items-center gap-2 rounded-full border border-border bg-white/5 px-6 py-3 text-sm font-medium text-foreground backdrop-blur-md transition-colors hover:border-primary/50 hover:text-primary"
      }
    >
      {children}
      {icon ?? <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />}
    </motion.a>
  );
}

/* ---------- Hero ---------- */
function Hero() {
  return (
    <section id="hero" className="relative flex min-h-[100dvh] items-center px-6 pt-32 overflow-hidden">
      <HeroScene />
      <div className="mx-auto w-full max-w-6xl relative z-10 flex flex-col md:flex-row items-center gap-12">
        <div className="flex-1">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.8, duration: 0.8 }}
            className="mb-8 inline-flex items-center gap-2 rounded-full border border-border bg-white/5 px-3 py-1 text-[11px] font-mono uppercase tracking-widest text-muted-foreground backdrop-blur-md"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-primary" />
            </span>
            Available for new opportunities
          </motion.div>

          <h1 className="max-w-5xl text-[clamp(2.75rem,8vw,7.5rem)] font-serif leading-[0.95] tracking-tight">
            <span className="text-gradient">Vinoth</span> .V
          </h1>

          <div className="mt-6 font-mono text-xl md:text-3xl text-muted-foreground h-12">
            <Typewriter
              options={{
                strings: [
                  'Aspiring Sofwtare Engineer',
                  'ML Engineer',
                  'Data Anayst',
                  'React Developer.',
                  'UI/UX Enthusiast.'
                ],
                autoStart: true,
                loop: true,
                delay: 50,
                deleteSpeed: 30,
              }}
            />
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.5, duration: 0.8 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground"
          >
                I transform ambitious ideas into thoughtful products
                 through engineering, design, and relentless execution.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.7, duration: 0.8 }}
            className="mt-10 flex flex-wrap items-center gap-3"
          >
            <MagneticButton href="#projects">View Work</MagneticButton>
            <MagneticButton href="/resume.pdf" target="_blank" variant="ghost" icon={<FileText className="h-4 w-4" />}>
              Download CV
            </MagneticButton>
            <MagneticButton href="#contact" variant="ghost" icon={<ArrowUpRight className="h-4 w-4" />}>
              Hire Me
            </MagneticButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 3, duration: 1 }}
            className="mt-16 flex gap-4"
          >
            {[
              { icon: Github, href: "https://github.com/vinozz-dev" },
              { icon: Linkedin, href: "https://www.linkedin.com/in/vinothdev24/" },
              { icon: Mail, href: "mailto:vinoth.th07@gmail.com" }
            ].map((social, i) => (
              <a key={i} href={social.href} target="_blank" rel="noopener noreferrer" className="p-3 rounded-full border border-border/50 text-muted-foreground hover:text-primary hover:border-primary/50 transition-all hover:scale-110 glass-panel">
                <social.icon className="w-5 h-5" />
              </a>
            ))}
          </motion.div>
        </div>

        {/* Profile Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotate: -5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ delay: 2, duration: 1, type: "spring" }}
          className="w-72 h-80 md:w-[350px] md:h-[450px] relative shrink-0 mx-auto md:mx-0 mt-12 md:mt-0 translate-x-16 translate-y-6 md:translate-x-32 md:translate-y-16"
        >
          <div className="absolute inset-0 bg-[var(--gradient-aurora)] rounded-3xl opacity-30 blur-2xl animate-pulse-glow translate-x-4" />
          <div className="absolute inset-0 rounded-3xl ring-1 ring-primary/20 shadow-[0_0_40px_-10px_var(--primary)] z-20 pointer-events-none transition-shadow duration-500 hover:shadow-[0_0_60px_-10px_var(--primary)]" />
          <img
            src="/profile.jpg"
            alt="Vinoth V"
            className="relative z-10 w-full h-full object-cover rounded-3xl shadow-[var(--shadow-elegant)] transition-all duration-500 hover:scale-[1.02]"
          />

          {/* Floating Tech Icons */}
 {/* React */}
<motion.div
  animate={{
    y: [0, -12, 0],
    rotate: [0, 8, -8, 0],
  }}
  transition={{
    repeat: Infinity,
    duration: 4,
    ease: "easeInOut",
  }}
  whileHover={{ scale: 1.2, rotate: 360 }}
  className="absolute -left-6 top-10 z-30 flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-400/20 bg-white/5 p-3 shadow-xl backdrop-blur-md"
  style={{ boxShadow: "0 0 20px rgba(97,218,251,0.35)" }}
>
  <SiReact className="h-full w-full text-[#61DAFB] drop-shadow-[0_0_10px_#61DAFB]" />
</motion.div>

{/* Java */}
<motion.div
  animate={{
    y: [0, 15, 0],
    rotate: [0, -10, 10, 0],
  }}
  transition={{
    repeat: Infinity,
    duration: 5,
    ease: "easeInOut",
    delay: 0.5,
  }}
  whileHover={{ scale: 1.2, rotate: -360 }}
  className="absolute -right-8 top-28 z-30 flex h-16 w-16 items-center justify-center rounded-2xl border border-orange-400/20 bg-white/5 p-3 shadow-xl backdrop-blur-md"
  style={{ boxShadow: "0 0 20px rgba(248,152,32,0.35)" }}
>
  <FaJava className="h-full w-full text-[#F89820] drop-shadow-[0_0_10px_#F89820]" />
</motion.div>

{/* Python */}
<motion.div
  animate={{
    y: [0, -15, 0],
    rotate: [0, 6, -6, 0],
  }}
  transition={{
    repeat: Infinity,
    duration: 4.5,
    ease: "easeInOut",
    delay: 1,
  }}
  whileHover={{ scale: 1.2, rotate: 360 }}
  className="absolute -left-5 bottom-20 z-30 flex h-12 w-12 items-center justify-center rounded-2xl border border-blue-400/20 bg-white/5 p-2.5 shadow-xl backdrop-blur-md"
  style={{ boxShadow: "0 0 20px rgba(55,118,171,0.35)" }}
>
  <SiPython className="h-full w-full text-[#3776AB] drop-shadow-[0_0_10px_#3776AB]" />
</motion.div>

{/* Node.js */}
<motion.div
  animate={{
    y: [0, 12, 0],
    rotate: [0, -8, 8, 0],
  }}
  transition={{
    repeat: Infinity,
    duration: 5,
    ease: "easeInOut",
    delay: 1.5,
  }}
  whileHover={{ scale: 1.2, rotate: -360 }}
  className="absolute -right-5 bottom-12 z-30 flex h-12 w-12 items-center justify-center rounded-2xl border border-green-400/20 bg-white/5 p-2.5 shadow-xl backdrop-blur-md"
  style={{ boxShadow: "0 0 20px rgba(51,153,51,0.35)" }}
>
  <SiNodedotjs className="h-full w-full text-[#339933] drop-shadow-[0_0_10px_#339933]" />
</motion.div>

{/* JavaScript */}
<motion.div
  animate={{
    y: [0, -10, 0],
    rotate: [0, 10, -10, 0],
  }}
  transition={{
    repeat: Infinity,
    duration: 4.8,
    ease: "easeInOut",
    delay: 2,
  }}
  whileHover={{ scale: 1.2, rotate: 360 }}
  className="absolute left-1/2 -translate-x-1/2 -top-6 z-30 flex h-12 w-12 items-center justify-center rounded-2xl border border-yellow-400/20 bg-white/5 p-2.5 shadow-xl backdrop-blur-md"
  style={{ boxShadow: "0 0 20px rgba(247,223,30,0.35)" }}
>
  <SiJavascript className="h-full w-full text-[#F7DF1E] drop-shadow-[0_0_10px_#F7DF1E]" />
</motion.div> */
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3.5, duration: 1 }}
      >
        <span className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">Scroll</span>
        <div className="w-[1px] h-12 bg-border relative overflow-hidden">
          <motion.div
            className="w-full h-1/2 bg-primary absolute top-0"
            animate={{ y: ["-100%", "200%"] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
          />
        </div>
      </motion.div>
    </section>
  );
}

/* ---------- Section shell ---------- */
function Section({ id, kicker, title, children }: { id: string; kicker: string; title: React.ReactNode; children: React.ReactNode }) {
  return (
    <section id={id} className="relative px-6 py-32">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mb-3 font-mono text-[10px] uppercase tracking-[0.3em] text-primary">/ {kicker}</div>
          <h2 className="max-w-3xl font-serif text-4xl leading-tight tracking-tight sm:text-6xl">{title}</h2>
        </motion.div>
        <div className="mt-16">{children}</div>
      </div>
    </section>
  );
}

/* ---------- About ---------- */
function About() {
  return (
    <Section id="about" kicker="Identity" title={<>An engineer who thinks in <span className="italic text-gradient">systems</span>, ships in <span className="italic text-gradient">details</span>.</>}>
      <div className="grid gap-10 md:grid-cols-5">
        <div className="md:col-span-3 space-y-6 text-lg leading-relaxed text-muted-foreground">
          <p>
            I build software that feels effortless to use and meaningful to own.
             My work blends full-stack engineering, artificial intelligence, 
             and thoughtful product design to create digital experiences that are fast, 
             scalable, and built with intention.
          </p>
          <p>
            I’m currently pursuing a B.Tech in Information Technology at Panimalar Engineering College, 
            while collaborating with founders to transform ideas into scalable, 
            production-ready products. Winning the National PREST-HACK-2K25 was a defining milestone—not 
            simply as an achievement, but as a reminder that meaningful innovation is driven by curiosity, 
            persistence, and execution.
          </p>
        </div>
        <div className="md:col-span-2">
          <div className="glass-panel p-6">
            <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Principles</div>
            <ul className="mt-4 space-y-3 text-sm">
              {["Build with purpose.", "Lead through action.", "Interfaces are arguments — make yours honest.", "Learn in public, deliver in private."].map((p) => (
                <li key={p} className="flex gap-3">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  );
}

const TECH_ICONS: Record<string, any> = {
  "TypeScript": SiTypescript,
  "JavaScript": SiJavascript,
  "Python": SiPython,
  "Java": FaJava,
  "React": SiReact,
  "React 19": SiReact,
  "Framer Motion": SiFramer,
  "Tailwind CSS": SiTailwindcss,
  "GSAP": SiGreensock,
  "Node.js": SiNodedotjs,
  "Express": SiExpress,
  "FastAPI": SiFastapi,
  "Django": SiDjango,
  "TensorFlow": SiTensorflow,
  "Scikit-learn": SiScikitlearn,
  "MongoDB": SiMongodb,
  "PostgreSQL": SiPostgresql,
  "MySQL": SiMysql,
  "Google Cloud": SiGooglecloud,
  "Vercel": SiVercel,
  "Supabase": SiSupabase,
  "Firebase": SiFirebase,
  "Git": SiGit,
  "GitHub": SiGithub,
  "Figma": SiFigma,
  "n8n": SiN8N,
};

/* ---------- Interactive Skill Icon ---------- */
function InteractiveSkillIcon({
  icon: Icon,
  name,
  mouseX,
  mouseY,
}: {
  icon: any;
  name: string;
  mouseX: import("motion/react").MotionValue<number>;
  mouseY: import("motion/react").MotionValue<number>;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  const springX = useSpring(x, { stiffness: 150, damping: 15, mass: 0.1 });
  const springY = useSpring(y, { stiffness: 150, damping: 15, mass: 0.1 });

  useEffect(() => {
    return mouseX.on("change", (latestX) => {
      if (!ref.current) return;
      const latestY = mouseY.get();
      if (latestX === 0 && latestY === 0) {
        x.set(0);
        y.set(0);
        return;
      }

      const rect = ref.current.getBoundingClientRect();
      const iconCenterX = rect.left + rect.width / 2;
      const iconCenterY = rect.top + rect.height / 2;

      const distanceX = latestX - iconCenterX;
      const distanceY = latestY - iconCenterY;
      const distance = Math.sqrt(distanceX ** 2 + distanceY ** 2);
      
      const MAX_DISTANCE = 200;
      
      if (distance < MAX_DISTANCE && distance > 0) {
        const strength = (MAX_DISTANCE - distance) / MAX_DISTANCE;
        const moveX = (distanceX * strength * 0.2); 
        const moveY = (distanceY * strength * 0.2);
        x.set(moveX);
        y.set(moveY);
      } else {
        x.set(0);
        y.set(0);
      }
    });
  }, [mouseX, mouseY, x, y]);

  return (
    <motion.div 
      ref={ref} 
      style={{ x: springX, y: springY }}
      className="group/item relative z-10 flex flex-col items-center justify-center gap-3 rounded-2xl border border-border bg-white/5 p-4 w-24 h-28 text-muted-foreground transition-all duration-300 hover:border-primary/50 hover:bg-primary/10 hover:text-primary hover:shadow-[0_0_20px_var(--primary)] hover:-translate-y-2 backdrop-blur-md"
    >
      <Icon className="h-8 w-8 pointer-events-none transition-transform duration-300 group-hover/item:scale-110" />
      <span className="text-[10px] font-medium tracking-wide text-center">{name}</span>
    </motion.div>
  );
}

/* ---------- Skills ---------- */
function Skills() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handlePointerMove = (e: React.PointerEvent) => {
    if (e.pointerType === "touch") return;
    mouseX.set(e.clientX);
    mouseY.set(e.clientY);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const allSkills = Object.values(SKILLS).flat();

  return (
    <div onPointerMove={handlePointerMove} onPointerLeave={handlePointerLeave} className="relative">
      <Section id="skills" kicker="Stack" title={<>The tools I reach for, <span className="italic text-gradient">by instinct</span>.</>}>
        
        <div className="relative mx-auto mt-10 max-w-5xl pb-10">
          {/* Background decoration */}
          <div className="absolute left-1/2 top-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--gradient-aurora)] opacity-20 blur-[100px]" />
          
          <div className="relative z-10 flex flex-wrap justify-center gap-4 px-4 sm:px-10">
            {allSkills.map((s, i) => {
              const Icon = TECH_ICONS[s] || Code2;
              return (
                <motion.div
                  key={s}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: i * 0.02 }}
                >
                  <InteractiveSkillIcon icon={Icon} name={s} mouseX={mouseX} mouseY={mouseY} />
                </motion.div>
              );
            })}
          </div>
        </div>

        <div className="pt-20 border-t border-border/50 mt-10 overflow-hidden">
          <div className="flex gap-8 whitespace-nowrap animate-marquee">
            {[...allSkills, ...allSkills].map((skill, i) => (
              <div key={i} className="flex items-center gap-2 font-mono text-sm text-muted-foreground/50 hover:text-primary transition-colors">
                <Sparkles className="w-3 h-3" /> {skill}
              </div>
            ))}
          </div>
        </div>
      </Section>
    </div>
  );
}

/* ---------- Projects ---------- */
function Projects() {
  return (
    <Section id="projects" kicker="Selected work" title={<>Products, not <span className="italic text-gradient">portfolios</span>.</>}>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {PROJECTS.map((p, i) => (
          <ProjectCard key={p.name} project={p} index={i} />
        ))}
      </div>
    </Section>
  );
}

function ProjectCard({ project, index }: { project: (typeof PROJECTS)[number]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 150, damping: 20 });
  const sry = useSpring(ry, { stiffness: 150, damping: 20 });

  const onMove = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    ry.set(px * 10);
    rx.set(-py * 10);
  };
  const reset = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="h-full"
    >
      <motion.div
        ref={ref}
        onPointerMove={onMove}
        onPointerLeave={reset}
        style={{ rotateX: srx, rotateY: sry, transformPerspective: 1200 }}
        className="glass-panel group relative flex flex-col overflow-hidden h-full border border-border bg-white/5 transition-colors hover:border-primary/30 rounded-3xl"
      >
        <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100 z-0">
          <div className={`absolute -inset-1/2 rounded-full bg-gradient-to-br ${project.hue} opacity-20 blur-3xl`} />
        </div>

        <div className="relative z-10 w-full h-56 overflow-hidden border-b border-border/50 shrink-0">
          <div className={`absolute inset-0 bg-gradient-to-br ${project.hue} opacity-80 mix-blend-overlay z-10`} />
          <div className="absolute inset-0 bg-background/20 backdrop-blur-sm z-0" />

          {/* Mock Browser Frame */}
          <div className="absolute inset-x-4 bottom-0 top-6 rounded-t-xl border border-white/20 border-b-0 bg-black/40 backdrop-blur-md shadow-2xl transition-transform duration-700 group-hover:translate-y-2 z-20">
            <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2 bg-white/5">
              <span className="h-2 w-2 rounded-full bg-red-400/70" />
              <span className="h-2 w-2 rounded-full bg-yellow-400/70" />
              <span className="h-2 w-2 rounded-full bg-green-400/70" />
              <span className="ml-2 font-mono text-[9px] uppercase tracking-widest text-white/50">{project.name.toLowerCase()}.app</span>
            </div>
            <div className="p-4 space-y-2 opacity-50">
              <div className="h-2 w-3/4 rounded-full bg-white/20" />
              <div className="h-2 w-1/2 rounded-full bg-white/10" />
            </div>
          </div>
        </div>

        <div className="relative z-20 flex flex-col flex-1 p-6 md:p-8">
          <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
            <span>0{index + 1}</span>
            <span className="h-px w-6 bg-border" />
            <span className="text-primary">{project.tag}</span>
          </div>
          <h3 className="mt-4 font-serif text-2xl leading-tight text-foreground transition-colors group-hover:text-primary">{project.name}</h3>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground flex-1">{project.blurb}</p>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.stack.map((s) => (
              <span key={s} className="rounded-full border border-border/50 bg-background/50 px-2.5 py-1 text-[10px] font-mono text-muted-foreground backdrop-blur-sm">
                {s}
              </span>
            ))}
          </div>

          <div className="mt-8 flex items-center justify-between pt-6 border-t border-border/50">
            <a data-magnet href={project.live || "#"} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:text-primary/80 transition-colors">
              <Eye className="h-3.5 w-3.5" /> View Project
            </a>
            <a data-magnet href={project.github || "#"} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground">
              <Github className="h-3.5 w-3.5" /> Code
            </a>
          </div>
        </div>
      </motion.div>
    </motion.article>
  );
}

/* ---------- Experience ---------- */
function Experience() {
  return (
    <Section id="experience" kicker="Journey" title={<>A short line, drawn with <span className="italic text-gradient">intent</span>.</>}>
      <div className="relative border-l border-border pl-8">
        {EXPERIENCE.map((e, i) => (
          <motion.div
            key={e.role}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            className="relative mb-12 last:mb-0"
          >
            <span className="absolute -left-[37px] top-2 grid h-3 w-3 place-items-center rounded-full aurora-bg shadow-[0_0_20px_var(--primary)]" />
            <div className="font-mono text-[11px] uppercase tracking-widest text-primary">{e.year}</div>
            <div className="mt-2 font-serif text-2xl">{e.role}</div>
            <div className="text-sm text-muted-foreground">{e.place}</div>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-muted-foreground">{e.detail}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

/* ---------- Achievements + Certifications ---------- */
function Achievements() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterCategory, setFilterCategory] = useState<"All" | "Achievement" | "Certification">("All");
  const [sortOrder, setSortOrder] = useState<"Newest" | "Oldest">("Newest");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentAwardIndex, setCurrentAwardIndex] = useState(0);

  // Combine and format data
  const allAwards: AwardItem[] = useMemo(() => {
    const achievements: AwardItem[] = ACHIEVEMENTS.map((a) => ({
      id: a.title + a.sub,
      title: a.title,
      organization: a.organization || a.sub,
      date: a.date || "2025",
      detail: a.detail,
      image: a.image,
      category: "Achievement",
    }));

    const certifications: AwardItem[] = CERTIFICATIONS.map((c: any) => ({
      id: c.id || c.name,
      title: c.name,
      organization: c.issuer,
      date: c.date,
      detail: "Professional certification credential.",
      image: c.image,
      category: "Certification",
      url: c.url,
      credentialId: c.id,
    }));

    return [...achievements, ...certifications];
  }, []);

  // Filter and sort
  const filteredAwards = useMemo(() => {
    let result = allAwards;

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(a =>
        a.title.toLowerCase().includes(q) ||
        a.organization.toLowerCase().includes(q)
      );
    }

    if (filterCategory !== "All") {
      result = result.filter(a => a.category === filterCategory);
    }

    result.sort((a, b) => {
      if (sortOrder === "Newest") {
        return b.date.localeCompare(a.date);
      } else {
        return a.date.localeCompare(b.date);
      }
    });

    return result;
  }, [allAwards, searchQuery, filterCategory, sortOrder]);

  const modalAwards = useMemo(() => {
    return filteredAwards.filter((a) => a.category === "Achievement");
  }, [filteredAwards]);

  const openModal = (awardId: string) => {
    const index = modalAwards.findIndex(a => a.id === awardId);
    if (index !== -1) {
      setCurrentAwardIndex(index);
      setIsModalOpen(true);
    }
  };

  return (
    <Section id="achievements" kicker="Recognition" title={<>Trophies matter less than what they <span className="italic text-gradient">unlock</span>.</>}>

      {/* Controls */}
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search recognitions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-10 w-full rounded-full border border-border bg-white/5 pl-10 pr-4 text-sm outline-none backdrop-blur-sm transition-colors focus:border-primary/50 focus:bg-white/10 md:w-64"
            />
          </div>
          <div className="flex h-10 items-center justify-center rounded-full border border-border bg-white/5 px-4 text-sm font-medium text-foreground backdrop-blur-sm">
            {filteredAwards.length} <span className="ml-1 text-muted-foreground hidden sm:inline">Recognitions</span>
          </div>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0">
          <div className="flex shrink-0 items-center rounded-full border border-border bg-white/5 p-1 backdrop-blur-sm">
            {(["All", "Achievement", "Certification"] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setFilterCategory(cat)}
                className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${filterCategory === cat ? "bg-primary/20 text-primary" : "text-muted-foreground hover:text-foreground"
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex shrink-0 items-center rounded-full border border-border bg-white/5 p-1 backdrop-blur-sm">
            {(["Newest", "Oldest"] as const).map((order) => (
              <button
                key={order}
                onClick={() => setSortOrder(order)}
                className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${sortOrder === order ? "bg-primary/20 text-primary" : "text-muted-foreground hover:text-foreground"
                  }`}
              >
                {order}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Achievements Column (70%) */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          <div className="mb-2 font-mono text-[10px] uppercase tracking-widest text-muted-foreground flex items-center gap-2">
            <Sparkles className="h-3 w-3" /> Key Achievements
          </div>
          <motion.div layout className="grid grid-cols-1 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredAwards.filter(a => a.category === "Achievement").map((award, i) => (
                <motion.div
                  key={award.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                >
                  <AchievementCard
                    award={award}
                    index={i}
                    onView={() => openModal(award.id)}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Certifications Column (30%) */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <div className="mb-2 font-mono text-[10px] uppercase tracking-widest text-muted-foreground flex items-center gap-2">
            <Command className="h-3 w-3" /> Certifications
          </div>
          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            <AnimatePresence mode="popLayout">
              {filteredAwards.filter(a => a.category === "Certification").map((award, i) => (
                <motion.div
                  key={award.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                >
                  <CertificateCard
                    award={award}
                    index={i}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>

      {filteredAwards.length === 0 && (
        <div className="py-20 text-center">
          <p className="text-muted-foreground">No recognitions found matching your criteria.</p>
        </div>
      )}

      {/* Modal */}
      <AwardModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        awards={modalAwards}
        currentIndex={currentAwardIndex}
        onNavigate={setCurrentAwardIndex}
      />
    </Section>
  );
}

/* ---------- Contact ---------- */
function Contact() {
  return (
    <section id="contact" className="relative px-6 py-40">
      <div className="mx-auto max-w-5xl">
        <div className="glass-panel relative overflow-hidden p-10 sm:p-16">
          <div className="pointer-events-none absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full opacity-40 blur-3xl" style={{ background: "var(--gradient-aurora)" }} />
          <div className="relative">
            <div className="mb-3 font-mono text-[10px] uppercase tracking-[0.3em] text-primary">/ Signal</div>
            <h2 className="max-w-3xl font-serif text-4xl leading-tight tracking-tight sm:text-6xl">
              Have a product worth <span className="italic text-gradient">making real</span>?
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
              I take on a small number of engagements each quarter — from AI product prototypes
              to full-stack builds. If your idea deserves care, let&apos;s talk.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <MagneticButton href="mailto:vinoth.th07@gmail.com" icon={<Mail className="h-4 w-4" />}>
                vinoth.th07@gmail.com
              </MagneticButton>
              <MagneticButton href="https://www.linkedin.com/in/vinothdev24/" target="_blank" variant="ghost" icon={<Linkedin className="h-4 w-4" />}>
                LinkedIn
              </MagneticButton>
              <MagneticButton href="https://github.com/vinozz-dev" target="_blank" variant="ghost" icon={<Github className="h-4 w-4" />}>
                GitHub
              </MagneticButton>
              <MagneticButton href="/resume.pdf" target="_blank" variant="ghost" icon={<FileText className="h-4 w-4" />}>
                Résumé
              </MagneticButton>
            </div>


            <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
              <ContactForm />
              <InteractiveTerminal />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Footer ---------- */
function Footer() {
  return (
    <footer className="border-t border-border/50 px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 text-xs text-muted-foreground sm:flex-row sm:items-center">
        <div className="flex items-center gap-2 font-mono uppercase tracking-widest">
          <span className="grid h-5 w-5 place-items-center rounded-full aurora-bg text-[10px] font-semibold text-primary-foreground">V</span>
          Vinoth V · © {new Date().getFullYear()}
        </div>
        <div className="flex items-center gap-4">
          <span className="hidden font-mono sm:inline">Crafted in Chennai · TypeScript &amp; taste</span>
          <a href="#hero" data-magnet className="rounded-full border border-border bg-white/5 px-3 py-1.5 transition-colors hover:border-primary/50 hover:text-primary">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}

/* ---------- Scroll progress ---------- */
function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const width = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  return <motion.div style={{ width }} className="fixed left-0 top-0 z-[60] h-[2px] aurora-bg" />;
}

/* ---------- Active section tracker ---------- */
function useActiveSection() {
  const [active, setActive] = useState("hero");
  useEffect(() => {
    const ids = NAV.map((n) => n.id);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);
  return active;
}

/* ---------- Main ---------- */
export function Portfolio() {
  const active = useActiveSection();

  useEffect(() => {
    // eslint-disable-next-line no-console
    console.log(
      "%c✦ Vinoth V — Digital Innovation Lab\n%cCurious how this is built? github.com/vinoth-v",
      "font-family: serif; font-size: 20px; color: #6ee7cf;",
      "font-family: monospace; font-size: 12px; color: #94a3b8;"
    );
  }, []);

  const structuredData = useMemo(
    () =>
      JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Person",
        name: "Vinoth V",
        jobTitle: "Full Stack Developer & AI Engineer",
        address: { "@type": "PostalAddress", addressLocality: "Chennai", addressRegion: "Tamil Nadu", addressCountry: "IN" },
        alumniOf: "Panimalar Engineering College",
        knowsAbout: ["Full-stack development", "Applied AI", "TypeScript", "React", "Python"],
      }),
    []
  );

  return (
    <div className="relative min-h-screen font-sans text-foreground selection:bg-primary/30">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredData }} />
      <Preloader />
      <CanvasBackground />
      <Aurora />
      <FluidCursor />
      <ScrollProgress />
      <TopNav active={active} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Achievements />
        <Contact />
      </main>
      <Footer />
      {/* Keyboard hint */}
      <div className="pointer-events-none fixed bottom-4 left-4 z-40 hidden items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-muted-foreground md:flex">
        <Command className="h-3 w-3" /> Scroll to explore
      </div>
      <MusicPlayer />
    </div>
  );
}
'use client';

import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowRight, ArrowUpRight, Code2, Layers3, Sparkles } from 'lucide-react';
import { projects } from '@/lib/projects';

const Scene = dynamic(() => import('@/components/Scene'), {
  ssr: false,
  loading: () => <div className="globe-loading"><span /></div>,
});

const rise = {
  hidden: { opacity: 0, y: 42 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const } },
};

export default function HomeExperience() {
  const heroRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const globeScale = useTransform(scrollYProgress, [0, 1], [1, 0.72]);
  const globeY = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const globeOpacity = useTransform(scrollYProgress, [0, 0.9, 1], [1, 0.8, 0.2]);

  return (
    <>
      <section className="experience-hero" ref={heroRef}>
        <div className="hero-grid-glow" />
        <div className="experience-wrap hero-layout">
          <motion.div className="hero-content" initial="hidden" animate="visible" variants={rise}>
            <p className="eyebrow hero-eyebrow"><span className="status-dot" /> INDEPENDENT CREATIVE DEVELOPER <i /></p>
            <p className="hero-overline">DESIGNING THE DIGITAL FRONTIER</p>
            <h1>Ideas have<br />a <span className="hero-gradient">universe.</span></h1>
            <p className="hero-description">I’m <strong>Muazzam Rana</strong> — a developer crafting useful digital products, expressive interfaces and interactive experiences for the web.</p>
            <div className="hero-buttons">
              <Link href="/projects" className="hero-primary">Explore selected work <ArrowUpRight size={17} /></Link>
              <Link href="/about" className="hero-secondary">A little about me <ArrowRight size={15} /></Link>
            </div>
            <div className="hero-footnote"><span>BASED IN PAKISTAN</span><span>WEB · INTERACTION · EXPERIMENTS</span></div>
          </motion.div>
          <motion.div className="globe-column" style={reduceMotion ? undefined : { scale: globeScale, y: globeY, opacity: globeOpacity }}>
            <div className="globe-halo" />
            <Scene />
            <span className="globe-coordinate coordinate-top">31° 31' N / 74° 21' E</span>
            <span className="globe-coordinate coordinate-bottom">FIG. 001 — DIGITAL WORLD</span>
            <span className="globe-orbit-label">CURIOUS BY DESIGN</span>
          </motion.div>
          <a className="hero-scroll" href="#intro"><span>SCROLL TO EXPLORE</span><ArrowDown size={15} /></a>
        </div>
      </section>

      <div className="experience-marquee" aria-label="Creative development, digital experiences, interaction design">
        <div className="marquee-track"><span>CREATIVE DEVELOPMENT</span><b>✳</b><span>DIGITAL EXPERIENCES</span><b>✳</b><span>INTERACTION DESIGN</span><b>✳</b><span>CREATIVE DEVELOPMENT</span><b>✳</b><span>DIGITAL EXPERIENCES</span><b>✳</b></div>
      </div>

      <section className="intro-section experience-wrap" id="intro">
        <motion.div className="intro-index" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.4 }} variants={rise}>
          <span>01 / THE INTRODUCTION</span><span className="index-line" />
        </motion.div>
        <motion.div className="intro-statement" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={rise}>
          <p>I build at the intersection of <span>technology</span>, thoughtful design and a curiosity for what’s next.</p>
          <div className="intro-aside"><span className="aside-star">✳</span><p>Turning ambitious ideas into clear, useful and memorable digital experiences.</p></div>
        </motion.div>
      </section>

      <section className="work-section" id="work">
        <div className="experience-wrap">
          <div className="work-heading">
            <div><p className="eyebrow">02 / SELECTED WORK</p><h2>Made to<br /><span>make a mark.</span></h2></div>
            <Link href="/projects" className="all-work-link">ALL PROJECTS <ArrowUpRight size={16} /></Link>
          </div>
          <div className="showcase-list">
            {projects.map((project, index) => (
              <motion.article key={project.slug} className={`showcase-card showcase-${project.accent}`} initial={{ opacity: 0, y: 35 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.6, delay: index * 0.05 }}>
                <Link href={`/projects/${project.slug}`} className="showcase-link">
                  <div className="showcase-visual image-placeholder" aria-label={`Image placeholder for ${project.title}`}>
                    <span>PROJECT IMAGE</span>
                    <small>ADD YOUR IMAGE HERE</small>
                  </div>
                  <div className="showcase-meta">
                    <div>
                      <span className="project-number">0{index + 1} / 04</span>
                      <h3>{project.title}</h3>
                      <p>{project.description}</p>
                      <div className="project-tech-list">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
                    </div>
                    <span className="case-link">VIEW PROJECT <ArrowUpRight size={15} /></span>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="approach-section">
        <div className="experience-wrap approach-layout">
          <motion.div className="approach-title" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={rise}>
            <p className="eyebrow">03 / HOW I THINK</p>
            <h2>Beyond the<br /><span>screen.</span></h2>
            <p className="approach-copy">Good digital work should feel effortless, but never ordinary. I care about the details users notice — and the engineering they don’t.</p>
            <Link href="/about" className="approach-link">MORE ABOUT MY APPROACH <ArrowUpRight size={16} /></Link>
          </motion.div>
          <div className="principles">
            <motion.article initial="hidden" whileInView="visible" viewport={{ once: true }} variants={rise}><span className="principle-number">01</span><div><Code2 /><h3>Build with purpose</h3><p>Start with the problem. Make every interaction earn its place.</p></div><span className="principle-mark">↗</span></motion.article>
            <motion.article initial="hidden" whileInView="visible" viewport={{ once: true }} variants={rise}><span className="principle-number">02</span><div><Layers3 /><h3>Design with clarity</h3><p>Thoughtful structure, responsive layouts and details that feel considered.</p></div><span className="principle-mark">↗</span></motion.article>
            <motion.article initial="hidden" whileInView="visible" viewport={{ once: true }} variants={rise}><span className="principle-number">03</span><div><Sparkles /><h3>Keep exploring</h3><p>Experiment with motion, depth and new ways to make the web engaging.</p></div><span className="principle-mark">↗</span></motion.article>
          </div>
        </div>
      </section>

      <section className="capabilities-section experience-wrap">
        <div className="capabilities-head"><p className="eyebrow">04 / THE TOOLKIT</p><h2>Curiosity is my<br /><span>favourite tool.</span></h2><p>Technologies I use to turn ideas into real things — and new ones I’m exploring along the way.</p></div>
        <div className="capability-tags">{['HTML & CSS','JavaScript','React','Next.js','Three.js','React Three Fiber','Node.js','Prisma','PostgreSQL','Git & GitHub','UI / UX','Motion Design'].map((skill, i) => <motion.span key={skill} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.035 }}>{skill}</motion.span>)}</div>
        <Link href="/skills" className="skills-link">EXPLORE ALL SKILLS <ArrowUpRight size={15} /></Link>
      </section>

      <section className="final-cta">
        <div className="cta-orbit cta-orbit-one" /><div className="cta-orbit cta-orbit-two" />
        <div className="experience-wrap cta-content">
          <p className="eyebrow">05 / HAVE SOMETHING IN MIND?</p>
          <h2>Let’s create<br /><span>what’s next.</span></h2>
          <p>Have an idea, a project or an opportunity? I’d love to hear about it.</p>
          <Link href="/contact" className="cta-button">START A CONVERSATION <ArrowUpRight size={17} /></Link>
        </div>
      </section>
    </>
  );
}

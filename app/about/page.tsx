import Link from 'next/link';
import { ArrowUpRight, Lightbulb, Rocket, Target } from 'lucide-react';

export default function About() {
  return (
    <section className="page wrap">
      <p className="eyebrow">02 / A LITTLE ABOUT ME</p>
      <div className="page-title-row">
        <h1>Curious mind.<br /><span className="gradient-text">Builder&apos;s heart.</span></h1>
        <p className="page-intro">I&apos;m Muazzam Rana, a developer interested in technology, design and problem-solving.</p>
      </div>
      <div className="about-panel">
        <div className="about-monogram">M<span>R</span></div>
        <div>
          <p className="eyebrow">THE PERSON BEHIND THE PIXELS</p>
          <h2>Turning ideas into useful digital experiences.</h2>
          <p className="body-copy">I enjoy building websites and interactive tools with clear interfaces, thoughtful details and responsive layouts. I&apos;m especially interested in creative development, problem-solving and the possibilities of the modern web.</p>
          <Link href="/projects" className="text-link">EXPLORE MY WORK <ArrowUpRight size={16} /></Link>
        </div>
      </div>
      <div className="value-grid">
        <article><Target /><h3>Purpose first</h3><p>Start with a real problem and make the experience useful.</p></article>
        <article><Lightbulb /><h3>Curious by nature</h3><p>Keep learning, testing ideas and exploring new technology.</p></article>
        <article><Rocket /><h3>Build and improve</h3><p>Turn a first version into something more thoughtful and reliable.</p></article>
      </div>
    </section>
  );
}

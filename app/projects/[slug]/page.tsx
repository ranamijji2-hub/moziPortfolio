import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { projects } from '@/lib/projects';

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default function ProjectDetail({ params }: { params: { slug: string } }) {
  const project = projects.find((item) => item.slug === params.slug);
  if (!project) notFound();

  return (
    <section className="page wrap detail-page">
      <Link href="/projects" className="back-link"><ArrowLeft size={15} /> ALL PROJECTS</Link>
      <div className={`detail-art ${project.accent}`}>
        <div className="art-grid" />
        <div className="detail-symbol">{project.symbol}</div>
        <div className="detail-orbit" />
        <span>{project.number} / PROJECT FILE</span>
      </div>
      <p className="eyebrow">{project.type.toUpperCase()} / {project.status.toUpperCase()}</p>
      <h1>{project.title}<span className="gradient-text">.</span></h1>
      <p className="detail-lede">{project.description}</p>
      <div className="detail-columns">
        <div><h3>OVERVIEW</h3><p>{project.detail}</p></div>
        <div>
          <h3>TECHNOLOGIES</h3>
          <div className="tag-list">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
          <h3 className="links-heading">PROJECT LINKS</h3>
          {project.live ? <a className="detail-link" href={project.live} target="_blank" rel="noreferrer">Visit live website <ArrowUpRight size={16} /></a> : <p className="muted small-note">Live demo link to be added.</p>}
          {project.github ? <a className="detail-link" href={project.github} target="_blank" rel="noreferrer">Source code <ArrowUpRight size={16} /></a> : <p className="muted small-note">Repository link to be added.</p>}
        </div>
      </div>
      <div className="next-project"><span>KEEP EXPLORING</span><Link href="/projects">More projects <ArrowUpRight /></Link></div>
    </section>
  );
}

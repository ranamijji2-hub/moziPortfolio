import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { projects } from '@/lib/projects';

export default function Projects() {
  return (
    <section className="page wrap projects-page">
      <p className="eyebrow">01 / THE WORK</p>
      <div className="page-title-row">
        <h1>Selected<br /><span className="gradient-text">projects.</span></h1>
        <p className="page-intro">A collection of experiments, useful tools and digital experiences. Each project has its own story and visual language.</p>
      </div>
      <div className="showcase-list project-showcase-list">
        {projects.map((project, index) => (
          <article key={project.slug} className={`showcase-card showcase-${project.accent}`}>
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
          </article>
        ))}
      </div>
    </section>
  );
}

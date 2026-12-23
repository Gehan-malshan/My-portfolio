import { useEffect } from 'react'
import { Link } from '@tanstack/react-router'
import { ArrowLeft } from 'lucide-react'
import TacticalLink from './TacticalLink'
import { portfolio } from './data/portfolio'
import TitleShine from './components/ui/TitleShine'
import BlinkingDotsFallback from './components/ui/BlinkingDotsFallback'
import { trackEvent } from './analytics'
import SplashCursor from './SplashCursor'
import './ProjectShowcase.css'

export default function ProjectDetail({ slug }: { slug: string }) {
  const project = portfolio.projects.find(item => item.slug === slug)
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }) }, [slug])

  if (!project) return <main className="project-detail-page project-not-found"><Link to="/" hash="projects" className="project-back"><ArrowLeft size={19}/> Back to projects</Link><h1><TitleShine>Project not found</TitleShine></h1><p>Choose a project from the portfolio.</p></main>

  const index = portfolio.projects.findIndex(item => item.slug === slug)
  const previous = portfolio.projects[(index - 1 + portfolio.projects.length) % portfolio.projects.length]
  const next = portfolio.projects[(index + 1) % portfolio.projects.length]
  const detailSections = 'detailSections' in project ? project.detailSections : undefined
  const collage = 'collage' in project ? project.collage : undefined
  const gallery = project.gallery.length > 0 && <div className={`project-detail-gallery${project.slug === 'matchmate' ? ' is-matchmate' : ''}`}>{project.gallery.map(image => <figure key={image.src}><a href={image.src} target="_blank" rel="noreferrer" aria-label={`Open ${image.caption} image full size`}><img src={image.src} alt={image.alt} loading="lazy" decoding="async"/></a><figcaption>{image.caption} <span>Open image to view full size ↗</span></figcaption></figure>)}</div>

  return <main className={`project-detail-page${project.slug === 'dine-mate-pos' ? ' is-dinemate' : ''}`}>
    <BlinkingDotsFallback/>
    <SplashCursor colors={['#ffffff']} rainbow={false} colorSpeed={0.2} force={0.15} shading={0.21} swirl={7} momentum={0.4} intensity={0.7} size={0.55} trail={0.5} intro={false} quality="medium" zIndex={0}/>
    <div className="project-detail-top"><Link to="/" hash="projects" className="project-back"><ArrowLeft size={19}/> Back to projects</Link><span>{project.number} / {String(portfolio.projects.length).padStart(2, '0')}</span></div>
    <header className="project-detail-header"><span className="project-kicker">{project.category} / Project details</span><h1><TitleShine>{project.title}</TitleShine></h1><p>{project.description}</p><div className="project-feature-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div></header>
    <div className={`project-detail-art${project.slug === 'govilink' ? ' project-detail-art-portrait' : ''}${collage ? ' project-detail-art-collage' : ''}`}>{collage ? collage.map(image => <img key={image.src} src={image.src} alt={image.alt} decoding="async"/>) : <img src={project.image} alt={`${project.title} project image`} decoding="async" fetchPriority="high"/>}</div>
    {project.slug !== 'matchmate' && gallery}
    <div className="project-detail-body"><section><span>01 / Overview</span><p>{project.overview}</p></section><section><span>02 / Challenge</span><p>{project.challenge}</p></section><section><span>03 / Approach</span><p>{project.approach}</p></section><section><span>04 / Outcome</span><p>{project.outcome}</p></section></div>
    {project.slug === 'matchmate' && gallery}
    {detailSections && <section className="project-detail-deep-dive" aria-labelledby="project-deep-dive-title"><div className="project-detail-deep-dive-heading"><span className="project-kicker">Engineering case study</span><h2 id="project-deep-dive-title">How {project.title} works</h2><p>{project.slug === 'matchmate' ? 'Product flows, service boundaries, AWS infrastructure, and the path from code to a verified staging release.' : 'The workflows, application architecture, and technical decisions behind the platform.'}</p></div><div className="project-detail-deep-dive-grid">{detailSections.map((section, sectionIndex) => <article key={section.title}><span>{String(sectionIndex + 5).padStart(2, '0')} / {project.title}</span><h3>{section.title}</h3><p>{section.body}</p></article>)}</div></section>}
    {(project.url || project.prototype || project.repository) && <div className="project-detail-links">{project.url && <TacticalLink href={project.url} label={project.slug === 'govilink' ? 'View Behance case study ↗' : project.slug === 'dine-mate-pos' ? 'View project case study ↗' : project.slug === 'studed' ? 'Read team article ↗' : 'Visit live project ↗'} newTab onNavigate={() => trackEvent('project_link_clicked', { project: project.slug, destination: 'case_study_or_live_site' })}/>}{project.prototype && <TacticalLink href={project.prototype} label="Explore Figma prototype ↗" newTab onNavigate={() => trackEvent('project_link_clicked', { project: project.slug, destination: 'prototype' })}/>}{project.repository && <TacticalLink href={project.repository} label="Source code ↗" newTab onNavigate={() => trackEvent('project_link_clicked', { project: project.slug, destination: 'repository' })}/>}</div>}
    <nav className="project-detail-navigation" aria-label="Browse projects"><TacticalLink href={`/projects/${previous.slug}`} label={`← Previous · ${previous.title}`}/><TacticalLink href={`/projects/${next.slug}`} label={`Next · ${next.title} →`}/></nav>
    <div className="project-detail-bottom"><span>Gehan Malshan © {new Date().getFullYear()}</span></div>
  </main>
}

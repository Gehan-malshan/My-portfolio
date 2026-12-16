import { useState } from 'react'
import { Link } from '@tanstack/react-router'
import { ArrowUpRight } from 'lucide-react'
import { portfolio } from './data/portfolio'
import './AboutProjectGallery.css'

const projects = portfolio.projects

export default function AboutProjectGallery() {
  const [active, setActive] = useState(0)
  const project = projects[active]

  return <div className="about-project-gallery" aria-label="Featured project gallery">
    <div className="about-project-preview">
      {projects.map((item, index) => <img
        key={item.slug}
        className={index === active ? 'is-active' : ''}
        src={item.image}
        alt=""
        loading="lazy"
        decoding="async"
        aria-hidden="true"
      />)}
      <div className="about-project-shade" aria-hidden="true"/>
      <div className="about-project-intro" key={project.slug}>
        <span className="about-project-category">{project.number} / {project.category}</span>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <Link to="/projects/$slug" params={{ slug: project.slug }} className="about-project-link">
          View project <ArrowUpRight size={17} aria-hidden="true"/>
        </Link>
      </div>
    </div>
    <div className="about-project-rail" aria-label="Choose a featured project">
      <span className="about-project-rail-label">Selected work</span>
      {projects.map((item, index) => <button
        key={item.slug}
        type="button"
        className={index === active ? 'is-active' : ''}
        aria-pressed={index === active}
        onMouseEnter={() => setActive(index)}
        onFocus={() => setActive(index)}
        onClick={() => setActive(index)}
      >
        <span>{item.number}</span>
        <strong>{item.title}</strong>
      </button>)}
    </div>
  </div>
}

import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowUpRight, Check, Copy, X } from 'lucide-react'
import { PROFILE } from '../data/portfolioData'

function useDialogKeys(onClose) {
  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', closeOnEscape)
    document.body.classList.add('dialog-open')
    return () => {
      window.removeEventListener('keydown', closeOnEscape)
      document.body.classList.remove('dialog-open')
    }
  }, [onClose])
}

function DialogFrame({ children, onClose, className = '' }) {
  useDialogKeys(onClose)
  return (
    <div className="dialog-scrim" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose()
    }}>
      <section className={`dialog-panel ${className}`} role="dialog" aria-modal="true">
        <button className="dialog-close icon-button" onClick={onClose} aria-label="Close dialog">
          <X size={18} />
        </button>
        {children}
      </section>
    </div>
  )
}

function ProjectCaseStudy({ project }) {
  return (
    <div className="case-study">
      <div className="case-study-image">
        <img src={project.image} alt="" />
        <span className="mono-label">{project.number} / CASE STUDY</span>
      </div>
      <div className="case-study-content">
        <div className="eyebrow">{project.category} <span>·</span> {project.year}</div>
        <h2 className="font-editorial">{project.title}</h2>
        <p className="case-summary">{project.summary}</p>
        <div className="case-section">
          <div className="mono-label">01 / ARCHITECTURE</div>
          <p>{project.architecture}</p>
        </div>
        <div className="case-section">
          <div className="mono-label">02 / TOOLKIT</div>
          <div className="tag-list">{project.stack.map((item) => <span className="tag" key={item}>{item}</span>)}</div>
        </div>
        {project.link ? (
          <a className="text-link" href={project.link} target="_blank" rel="noreferrer">
            {project.linkLabel || 'Explore the project'} <ArrowUpRight size={15} />
          </a>
        ) : (
          <span className="text-link text-link-placeholder" aria-disabled="true">
            {project.linkLabel || 'Project link coming soon'}
          </span>
        )}
      </div>
    </div>
  )
}

function PhotoLightbox({ photo }) {
  return (
    <div className="lightbox-content">
      <div className="lightbox-photo"><img src={photo.image} alt={photo.caption} /></div>
      <div className="lightbox-caption">
        <span className="mono-label">{photo.plate} / FIELD NOTES</span>
        <h2 className="font-editorial">{photo.title}</h2>
        <p>{photo.caption}</p>
        <div className="exif-grid">
          {Object.entries(photo.exif).map(([label, value]) => (
            <div key={label}><span className="mono-label">{label}</span><span>{value}</span></div>
          ))}
        </div>
      </div>
    </div>
  )
}

function AboutContact() {
  const [copyState, setCopyState] = useState('idle')

  const copyEmail = () => {
    if (!navigator.clipboard) {
      setCopyState('failed')
      return
    }
    navigator.clipboard.writeText(PROFILE.email).then(
      () => {
        setCopyState('copied')
        window.setTimeout(() => setCopyState('idle'), 1800)
      },
      () => setCopyState('failed'),
    )
  }

  return (
    <div className="about-content">
      <span className="mono-label">A NOTE FROM THE MAKER</span>
      <h2 className="font-editorial">Curious by nature.<br /><em>Developer by practice.</em></h2>
      <p className="about-lede">{PROFILE.introduction}</p>
      <p className="about-location"><span className="status-dot" /> {PROFILE.location} <span>—</span> {PROFILE.availability}</p>
      <div className="about-rule" />
      <div className="mono-label">CURRENTLY LEARNING & BUILDING WITH</div>
      <div className="tag-list about-tags">{PROFILE.stack.map((item) => <span className="tag" key={item}>{item}</span>)}</div>
      <div className="about-contact-row">
        <div>
          <div className="mono-label">SAY HELLO</div>
          <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
        </div>
        <button className="copy-button" onClick={copyEmail}>
          {copyState === 'copied' ? <Check size={15} /> : <Copy size={15} />}
          {copyState === 'failed' ? 'Copy failed' : copyState === 'copied' ? 'Copied' : 'Copy email'}
        </button>
      </div>
      <div className="social-links">
        <a href={PROFILE.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={13} /></a>
        <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={13} /></a>
      </div>
    </div>
  )
}

export default function Modals({ modal, onClose }) {
  if (!modal) return null

  if (modal.type === 'about') {
    return (
      <DialogFrame onClose={onClose} className="about-dialog">
        <AboutContact />
      </DialogFrame>
    )
  }

  return (
    <DialogFrame onClose={onClose} className={modal.type === 'photo' ? 'photo-dialog' : 'project-dialog'}>
      {modal.type === 'project'
        ? <ProjectCaseStudy project={modal.item} />
        : <PhotoLightbox photo={modal.item} />}
    </DialogFrame>
  )
}

export function BackButton({ onClick, label = 'Back to workbench' }) {
  return <button className="text-link" onClick={onClick}><ArrowLeft size={15} /> {label}</button>
}

import { useEffect, type MouseEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import type { Project } from '../data/portfolio';

type Props = { project: Project | null; onClose: () => void };

export default function ProjectModal({ project, onClose }: Props) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKeyDown); document.body.style.overflow = ''; };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event: MouseEvent<HTMLDivElement>) => { if (event.target === event.currentTarget) onClose(); }}>
          <motion.article className={`project-modal accent-${project.accent}`} initial={{ opacity: 0, y: 20, scale: 0.99 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12, scale: 0.99 }} transition={{ type: 'spring', damping: 28, stiffness: 260 }} role="dialog" aria-modal="true" aria-labelledby="modal-title">
            <div className="modal-topline"><span>PROJECT / {project.number} · {project.period}</span><button className="icon-button" onClick={onClose} aria-label="Close project details"><X size={18} /></button></div>
            <div className="modal-title-row"><div><span className="eyebrow">{project.type}</span><h2 id="modal-title">{project.title}<span className="accent-dot">.</span></h2><p>{project.description}</p></div><span className="modal-status"><i />{project.status}</span></div>
            <div className="modal-metrics">{project.metrics.map((metric) => <div key={metric.label}><strong>{metric.value}</strong><span>{metric.label}</span></div>)}</div>
            <div className="modal-content-grid">
              <div><span className="eyebrow">CONTRIBUTIONS</span><ul className="modal-list">{project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul></div>
              <div><span className="eyebrow">TECHNICAL BREAKDOWN</span><div className="architecture-list">{project.architecture.map((item, index) => <div className="architecture-row" key={item.label}><span className="arch-index">0{index + 1}</span><div><b>{item.label}</b><span>{item.value}</span></div></div>)}</div></div>
            </div>
            <div className="modal-stack"><span className="eyebrow">TECHNOLOGIES / METHODS</span><div className="tag-list">{project.stack.map((item) => <span key={item}>{item}</span>)}</div></div>
            <div className="modal-footnote"><ArrowUpRight size={14} /> Project details and reported results are presented as stated in the résumé.</div>
          </motion.article>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

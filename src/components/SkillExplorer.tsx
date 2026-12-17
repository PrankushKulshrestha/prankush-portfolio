import { useMemo, useState, type ChangeEvent } from 'react';
import { ArrowUpRight, Search, Layers3 } from 'lucide-react';
import { motion } from 'framer-motion';
import { skillCategories } from '../data/portfolio';

export default function SkillExplorer() {
  const [activeCategory, setActiveCategory] = useState(skillCategories[0].id);
  const [selectedSkill, setSelectedSkill] = useState(skillCategories[0].skills[0].name);
  const [query, setQuery] = useState('');

  const category = skillCategories.find((item) => item.id === activeCategory) ?? skillCategories[0];
  const filteredSkills = useMemo(() => category.skills.filter((skill) => skill.name.toLowerCase().includes(query.toLowerCase())), [category, query]);
  const selected = category.skills.find((skill) => skill.name === selectedSkill) ?? filteredSkills[0];
  const allSkillCount = skillCategories.reduce((total, item) => total + item.skills.length, 0);

  const chooseCategory = (id: string) => {
    const next = skillCategories.find((item) => item.id === id);
    setActiveCategory(id);
    setSelectedSkill(next?.skills[0]?.name ?? '');
    setQuery('');
  };

  return (
    <div className="skill-explorer">
      <div className="skill-sidebar">
        <div className="skill-count"><span className="count-orbit"><Layers3 size={14} /></span><span><strong>{allSkillCount}</strong> skills & technologies</span></div>
        <div className="skill-category-list" role="tablist" aria-label="Skill categories">
          {skillCategories.map((item, index) => (
            <button className={`skill-category ${activeCategory === item.id ? 'active' : ''}`} key={item.id} onClick={() => chooseCategory(item.id)} role="tab" aria-selected={activeCategory === item.id}>
              <span className="skill-cat-number">0{index + 1}</span><span>{item.label}</span><ArrowUpRight size={14} />
            </button>
          ))}
        </div>
        <div className="skill-sidebar-note">A structured view of the résumé skills inventory</div>
      </div>
      <div className="skill-main" role="tabpanel">
        <div className="skill-main-head">
          <div><span className="eyebrow">{category.eyebrow}</span><h3>{category.label}<span className="accent-dot">.</span></h3><p>{category.description}</p></div>
          <label className="skill-search"><Search size={15} /><input value={query} onChange={(event: ChangeEvent<HTMLInputElement>) => setQuery(event.target.value)} placeholder="Search skills" aria-label="Search skills in this category" /></label>
        </div>
        <div className="skill-chip-grid">
          {filteredSkills.map((skill, index) => (
            <motion.button key={skill.name} className={`skill-chip ${selectedSkill === skill.name ? 'selected' : ''}`} onClick={() => setSelectedSkill(skill.name)} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.018 }}>
              <span className="chip-indicator" />{skill.name}<ArrowUpRight size={13} />
            </motion.button>
          ))}
          {filteredSkills.length === 0 && <p className="empty-state">No match in this category. Try another search.</p>}
        </div>
        {selected && (
          <motion.div className="skill-detail" key={selected.name} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}>
            <div className="skill-detail-icon"><Layers3 size={17} /></div>
            <div className="skill-detail-copy"><span className="eyebrow">{selected.context.toUpperCase()} / {selected.name.toUpperCase()}</span><p>{selected.detail}</p></div>
          </motion.div>
        )}
      </div>
    </div>
  );
}

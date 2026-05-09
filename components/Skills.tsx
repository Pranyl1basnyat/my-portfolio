import React from 'react';

interface Skill {
  name: string;
  icon: React.FC<{ className?: string }>;
}

interface SkillsProps {
  skills: Skill[];
}

const Skills: React.FC<SkillsProps> = ({ skills }) => {
  return (
    <section id="skills">
      <h2 className="text-3xl font-bold mb-8 gradient-text">Skills</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6">
        {skills.map((skill, index) => (
          <div
            key={index}
            className="glass rounded-xl p-6 flex flex-col items-center gap-3 hover-lift cursor-default"
          >
            <skill.icon className="w-12 h-12" />
            <span className="text-text-primary font-medium text-sm text-center">{skill.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;

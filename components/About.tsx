import React from 'react';

interface AboutProps {
  description: string;
}

const About: React.FC<AboutProps> = ({ description }) => {
  return (
    <section id="about">
      <h2 className="text-3xl font-bold mb-8 gradient-text">About Me</h2>
      <div className="glass rounded-xl p-8">
        <p className="text-text-secondary text-lg leading-relaxed">{description}</p>
      </div>
    </section>
  );
};

export default About;

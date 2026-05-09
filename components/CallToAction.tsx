import React from 'react';

const CallToAction: React.FC = () => {
  return (
    <section className="glass rounded-xl p-12 text-center">
      <h2 className="text-3xl font-bold mb-4 gradient-text">Let's Work Together</h2>
      <p className="text-text-secondary text-lg mb-8 max-w-xl mx-auto">
        I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
      </p>
      <a
        href="mailto:pranylbasnyat@gmail.com"
        className="inline-flex items-center gap-2 px-8 py-4 bg-accent rounded-lg text-white font-semibold hover:opacity-90 transition-all hover-lift"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
        Get In Touch
      </a>
    </section>
  );
};

export default CallToAction;

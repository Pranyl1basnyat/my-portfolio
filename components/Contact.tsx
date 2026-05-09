import React from 'react';

interface ContactProps {
  email: string;
  phone: string;
}

const Contact: React.FC<ContactProps> = ({ email, phone }) => {
  return (
    <section id="contact">
      <h2 className="text-3xl font-bold mb-8 gradient-text">Contact</h2>
      <div className="glass rounded-xl p-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center text-accent flex-shrink-0">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <div>
              <p className="text-text-secondary text-sm mb-1">Email</p>
              <a href={`mailto:${email}`} className="text-text-primary hover:text-accent transition-colors">
                {email}
              </a>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center text-accent flex-shrink-0">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            </div>
            <div>
              <p className="text-text-secondary text-sm mb-1">Phone</p>
              <a href={`tel:${phone}`} className="text-text-primary hover:text-accent transition-colors">
                {phone}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

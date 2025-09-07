import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="text-center p-6 mt-12 border-t border-base-300">
      <p className="text-sm text-text-secondary">
        Disclaimer: LegalAI provides AI-generated analysis and should not be considered legal advice.
        <br />
        Always verify critical information through independent legal research.
      </p>
    </footer>
  );
};

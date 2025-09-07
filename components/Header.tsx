import React from 'react';

const ScalesOfJusticeIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93s3.05-7.44 7-7.93v15.86zm2-15.86c1.03.13 2 .45 2.87.93L15.87 5c-.87-.48-1.84-.8-2.87-.93zM13 7v2h2c0 2.21-1.79 4-4 4s-4-1.79-4-4h2V7h4zm5.87 2.13c.48.87.8 1.84.93 2.87h-1.93c-.13-1.03-.45-2-.93-2.87l1.93-.01zM13 15v2h2c0 2.21-1.79 4-4 4s-4-1.79-4-4h2v-2h4zm2.87 2.13c.48-.87.8-1.84.93-2.87h1.93c-.13 1.03-.45 2-.93 2.87l-1.93.01z" />
     <path d="M1 10.5L6 9v3l-5 1.5V10.5zM18 9l5 1.5v3L18 12V9zm-3.5 1.5L12 12l-2.5-1.5L12 9l2.5 1.5zM23 10.5V12l-5-1.5V9l5 1.5zM1 12v-1.5L6 12V9l-5 1.5zM12 21l-3.5-2h7L12 21zm-1-3h2v-2h-2v2zM3 3l3 3-1 1-3-3 1-1zm18 0l-3 3 1 1 3-3-1-1z" />
  </svg>
);


export const Header: React.FC = () => {
  return (
    <header className="text-center p-6 border-b border-base-300">
        <div className="flex items-center justify-center gap-4 mb-2">
            <ScalesOfJusticeIcon className="w-10 h-10 text-brand-secondary" />
            <h1 className="text-4xl font-bold tracking-tight text-text-primary">
                LegalAI Assistant
            </h1>
        </div>
      <p className="text-lg text-text-secondary">
        Your AI-powered partner for Indian case law research.
      </p>
    </header>
  );
};

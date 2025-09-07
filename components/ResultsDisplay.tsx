import React from 'react';
import type { AnalysisResult } from '../types';
import { Loader } from './Loader';

interface ResultsDisplayProps {
  loading: boolean;
  error: string | null;
  result: AnalysisResult | null;
  isInitialState: boolean;
}

const DocumentIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
    </svg>
);

const LinkIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13.19 8.688a4.5 4.5 0 0 1 1.242 7.244l-4.5 4.5a4.5 4.5 0 0 1-6.364-6.364l1.757-1.757m13.35-.622 1.757-1.757a4.5 4.5 0 0 0-6.364-6.364l-4.5 4.5a4.5 4.5 0 0 0 1.242 7.244" />
    </svg>
);


export const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ loading, error, result, isInitialState }) => {
  if (isInitialState) {
    return (
      <div className="text-center p-10 bg-base-200 rounded-lg max-w-3xl mx-auto">
        <DocumentIcon className="w-16 h-16 mx-auto text-base-300" />
        <h2 className="mt-4 text-2xl font-semibold">Ready for your query</h2>
        <p className="mt-2 text-text-secondary">
          Enter a question above to begin your legal research with AI assistance.
        </p>
      </div>
    );
  }

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return (
      <div className="text-center p-10 bg-red-900/20 border border-red-500 rounded-lg max-w-3xl mx-auto">
        <h2 className="text-2xl font-semibold text-red-400">An Error Occurred</h2>
        <p className="mt-2 text-red-300">{error}</p>
      </div>
    );
  }

  if (!result) {
    return null;
  }

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      {/* Analysis Section */}
      <div className="bg-base-200 p-6 rounded-lg shadow-lg">
        <h2 className="text-2xl font-bold mb-4 text-brand-secondary">AI Analysis</h2>
        <div className="prose prose-invert max-w-none text-text-primary space-y-4">
          {result.text.split('\n').map((paragraph, index) => (
             <p key={index}>{paragraph}</p>
          ))}
        </div>
      </div>

      {/* Sources Section */}
      {result.sources.length > 0 && (
        <div className="bg-base-200 p-6 rounded-lg shadow-lg">
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
            <LinkIcon className="w-6 h-6" />
            Sources
          </h2>
          <ul className="space-y-3">
            {result.sources.map((source, index) => (
              <li key={index} className="bg-base-100 p-4 rounded-md border border-base-300 hover:border-brand-secondary transition-colors">
                <a
                  href={source.web.uri}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group"
                >
                  <p className="font-semibold text-brand-secondary group-hover:underline">
                    {source.web.title || "Untitled Source"}
                  </p>
                  <p className="text-sm text-text-secondary truncate">{source.web.uri}</p>
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

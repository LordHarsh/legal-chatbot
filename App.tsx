import React, { useState } from 'react';
import { Header } from './components/Header';
import { SearchBar } from './components/SearchBar';
import { ResultsDisplay } from './components/ResultsDisplay';
import { Footer } from './components/Footer';
import { getLegalAnalysis } from './services/geminiService';
import type { AnalysisResult } from './types';

function App() {
  const [query, setQuery] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [isInitialState, setIsInitialState] = useState<boolean>(true);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setError(null);
    setResult(null);
    setIsInitialState(false);

    try {
      const analysis = await getLegalAnalysis(query);
      setResult(analysis);
    } catch (err: unknown) {
        if (err instanceof Error) {
            setError(err.message);
        } else {
            setError("An unexpected error occurred.");
        }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Header />
      <main className="flex-grow container mx-auto px-4">
        <SearchBar
          query={query}
          setQuery={setQuery}
          handleSearch={handleSearch}
          loading={loading}
        />
        <div className="mt-8">
            <ResultsDisplay
              loading={loading}
              error={error}
              result={result}
              isInitialState={isInitialState}
            />
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default App;

import React, { useState } from 'react';
import { Search, TrendingUp, Users } from 'lucide-react';

interface HeroInputProps {
  onAnalyze: (url: string) => void;
  onAnalyzeKeyword: (keyword: string) => void;
  onAnalyzeCompetitors: (baseDomain: string, competitors: string[]) => void;
  isLoading: boolean;
}

type AnalysisMode = 'domain' | 'keyword' | 'competitor';

export const HeroInput: React.FC<HeroInputProps> = ({
  onAnalyze,
  onAnalyzeKeyword,
  onAnalyzeCompetitors,
  isLoading,
}) => {
  const [mode, setMode] = useState<AnalysisMode>('domain');
  const [domainInput, setDomainInput] = useState('');
  const [keywordInput, setKeywordInput] = useState('');
  const [baseDomainInput, setBaseDomainInput] = useState('');
  const [competitorInputs, setCompetitorInputs] = useState(['', '', '']);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (mode === 'domain' && domainInput.trim()) {
      let url = domainInput.trim();
      if (!url.startsWith('http://') && !url.startsWith('https://')) {
        url = 'https://' + url;
      }
      onAnalyze(url);
    } else if (mode === 'keyword' && keywordInput.trim()) {
      onAnalyzeKeyword(keywordInput.trim());
    } else if (mode === 'competitor' && baseDomainInput.trim()) {
      const competitors = competitorInputs.filter(c => c.trim() !== '');
      if (competitors.length > 0) {
        onAnalyzeCompetitors(baseDomainInput.trim(), competitors);
      }
    }
  };

  const handleCompetitorChange = (index: number, value: string) => {
    const newInputs = [...competitorInputs];
    newInputs[index] = value;
    setCompetitorInputs(newInputs);
  };

  return (
    <div className="flex-grow flex items-center justify-center px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-4xl w-full">
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
            Powerful SEO Analysis Tools
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Analyze domains, research keywords, and compare competitors with comprehensive SEO insights
          </p>
        </div>

        {/* Mode Selection */}
        <div className="flex gap-4 mb-8 justify-center flex-wrap">
          <button
            onClick={() => setMode('domain')}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-colors ${
              mode === 'domain'
                ? 'bg-primary text-primary-foreground'
                : 'bg-secondary text-secondary-foreground hover:bg-accent'
            }`}
          >
            <Search className="w-5 h-5" />
            Site Explorer
          </button>
          <button
            onClick={() => setMode('keyword')}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-colors ${
              mode === 'keyword'
                ? 'bg-primary text-primary-foreground'
                : 'bg-secondary text-secondary-foreground hover:bg-accent'
            }`}
          >
            <TrendingUp className="w-5 h-5" />
            Keyword Explorer
          </button>
          <button
            onClick={() => setMode('competitor')}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-colors ${
              mode === 'competitor'
                ? 'bg-primary text-primary-foreground'
                : 'bg-secondary text-secondary-foreground hover:bg-accent'
            }`}
          >
            <Users className="w-5 h-5" />
            Competitor Analysis
          </button>
        </div>

        {/* Input Forms */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'domain' && (
            <div className="bg-card border border-border rounded-lg p-6">
              <label className="block text-sm font-medium text-foreground mb-3">
                Enter Domain URL
              </label>
              <div className="flex gap-3">
                <input
                  type="text"
                  value={domainInput}
                  onChange={(e) => setDomainInput(e.target.value)}
                  placeholder="example.com"
                  className="flex-1 px-4 py-3 bg-background border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring text-foreground placeholder:text-muted-foreground"
                  disabled={isLoading}
                />
                <button
                  type="submit"
                  disabled={isLoading || !domainInput.trim()}
                  className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? 'Analyzing...' : 'Analyze'}
                </button>
              </div>
            </div>
          )}

          {mode === 'keyword' && (
            <div className="bg-card border border-border rounded-lg p-6">
              <label className="block text-sm font-medium text-foreground mb-3">
                Enter Keyword
              </label>
              <div className="flex gap-3">
                <input
                  type="text"
                  value={keywordInput}
                  onChange={(e) => setKeywordInput(e.target.value)}
                  placeholder="seo tools"
                  className="flex-1 px-4 py-3 bg-background border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring text-foreground placeholder:text-muted-foreground"
                  disabled={isLoading}
                />
                <button
                  type="submit"
                  disabled={isLoading || !keywordInput.trim()}
                  className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? 'Analyzing...' : 'Analyze'}
                </button>
              </div>
            </div>
          )}

          {mode === 'competitor' && (
            <div className="bg-card border border-border rounded-lg p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-3">
                  Your Domain
                </label>
                <input
                  type="text"
                  value={baseDomainInput}
                  onChange={(e) => setBaseDomainInput(e.target.value)}
                  placeholder="yourdomain.com"
                  className="w-full px-4 py-3 bg-background border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring text-foreground placeholder:text-muted-foreground"
                  disabled={isLoading}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-foreground mb-3">
                  Competitor Domains (up to 3)
                </label>
                <div className="space-y-3">
                  {competitorInputs.map((input, index) => (
                    <input
                      key={index}
                      type="text"
                      value={input}
                      onChange={(e) => handleCompetitorChange(index, e.target.value)}
                      placeholder={`competitor${index + 1}.com`}
                      className="w-full px-4 py-3 bg-background border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring text-foreground placeholder:text-muted-foreground"
                      disabled={isLoading}
                    />
                  ))}
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading || !baseDomainInput.trim() || !competitorInputs.some(c => c.trim())}
                className="w-full px-8 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? 'Analyzing...' : 'Compare Competitors'}
              </button>
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

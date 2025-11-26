import React from 'react';
import { KeywordAnalysis } from '../types';
import { StatCard } from './StatCard';
import { Search, TrendingUp, DollarSign, Target } from 'lucide-react';

interface KeywordResultsProps {
  data: KeywordAnalysis[];
}

export const KeywordResults: React.FC<KeywordResultsProps> = ({ data }) => {
  if (!data || data.length === 0) {
    return null;
  }

  const keywordData = data[0];

  const formatNumber = (num: number): string => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    }
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
  };

  return (
    <div className="flex-grow px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-2">"{keywordData.keyword}"</h2>
          <p className="text-muted-foreground">Analysis Date: {keywordData.date}</p>
        </div>

        {/* Overview Metrics */}
        <div className="mb-8">
          <h3 className="text-xl font-semibold text-foreground mb-4">Keyword Overview</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <StatCard
              label="Search Volume"
              value={formatNumber(keywordData.overview.search_volume)}
              icon={<Search className="w-6 h-6" />}
            />
            <StatCard
              label="Competition"
              value={keywordData.overview.competition_level}
              icon={<Target className="w-6 h-6" />}
            />
            <StatCard
              label="CPC"
              value={`$${keywordData.overview.cpc.toFixed(2)}`}
              icon={<DollarSign className="w-6 h-6" />}
            />
            <StatCard
              label="Competition Score"
              value={(keywordData.overview.competition * 100).toFixed(0) + '%'}
              icon={<TrendingUp className="w-6 h-6" />}
            />
          </div>
        </div>

        {/* Matching Terms */}
        {keywordData.matching_terms && keywordData.matching_terms.keywords.length > 0 && (
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold text-foreground">Matching Terms</h3>
              <p className="text-sm text-muted-foreground">
                {keywordData.matching_terms.total_count} total keywords
              </p>
            </div>
            <div className="bg-card border border-border rounded-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-muted">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                        Keyword
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                        Search Volume
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                        Competition
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                        CPC
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-card divide-y divide-border">
                    {keywordData.matching_terms.keywords.map((keyword, index) => (
                      <tr key={index} className="hover:bg-accent transition-colors">
                        <td className="px-6 py-4 text-sm text-foreground">
                          {keyword.keyword}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-foreground">
                          {formatNumber(keyword.search_volume || 0)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-foreground">
                          {keyword.competition_level || 'N/A'}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-foreground">
                          ${keyword.cpc?.toFixed(2) || 'N/A'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Related Terms */}
        {keywordData.related_terms && keywordData.related_terms.keywords.length > 0 && (
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold text-foreground">Related Terms</h3>
              <p className="text-sm text-muted-foreground">
                {keywordData.related_terms.total_count} total keywords
              </p>
            </div>
            <div className="bg-card border border-border rounded-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-muted">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                        Keyword
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                        Search Volume
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                        Competition
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                        CPC
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-card divide-y divide-border">
                    {keywordData.related_terms.keywords.map((keyword, index) => (
                      <tr key={index} className="hover:bg-accent transition-colors">
                        <td className="px-6 py-4 text-sm text-foreground">
                          {keyword.keyword}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-foreground">
                          {formatNumber(keyword.search_volume || 0)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-foreground">
                          {keyword.competition_level || 'N/A'}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-foreground">
                          ${keyword.cpc?.toFixed(2) || 'N/A'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Keyword Ideas */}
        {keywordData.keyword_ideas && keywordData.keyword_ideas.keywords.length > 0 && (
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold text-foreground">Keyword Ideas</h3>
              <p className="text-sm text-muted-foreground">
                {keywordData.keyword_ideas.total_count} total keywords
              </p>
            </div>
            <div className="bg-card border border-border rounded-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-muted">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                        Keyword
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                        Search Volume
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                        Competition
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                        CPC
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-card divide-y divide-border">
                    {keywordData.keyword_ideas.keywords.map((keyword, index) => (
                      <tr key={index} className="hover:bg-accent transition-colors">
                        <td className="px-6 py-4 text-sm text-foreground">
                          {keyword.keyword}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-foreground">
                          {formatNumber(keyword.search_volume || 0)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-foreground">
                          {keyword.competition_level || 'N/A'}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-foreground">
                          ${keyword.cpc?.toFixed(2) || 'N/A'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Summary */}
        {keywordData.summary && (
          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="text-xl font-semibold text-foreground mb-4">Analysis Summary</h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Total Suggestions</p>
                <p className="text-2xl font-bold text-foreground">
                  {formatNumber(keywordData.summary.total_suggestions)}
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Total Search Volume</p>
                <p className="text-2xl font-bold text-foreground">
                  {formatNumber(keywordData.summary.total_search_volume_all)}
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">High Volume Keywords</p>
                <p className="text-2xl font-bold text-foreground">
                  {formatNumber(keywordData.summary.high_volume_keywords)}
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Low Competition</p>
                <p className="text-2xl font-bold text-foreground">
                  {formatNumber(keywordData.summary.low_competition_keywords)}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

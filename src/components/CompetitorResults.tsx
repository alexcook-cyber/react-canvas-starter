import React from 'react';
import { CompetitorAnalysisResult } from '../types';
import { StatCard } from './StatCard';
import { TrendingUp, Target, Award, Zap } from 'lucide-react';

interface CompetitorResultsProps {
  data: CompetitorAnalysisResult;
}

export const CompetitorResults: React.FC<CompetitorResultsProps> = ({ data }) => {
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
          <h2 className="text-3xl font-bold text-foreground mb-2">Competitor Analysis</h2>
          <p className="text-muted-foreground">Base Domain: {data.base_domain}</p>
          <p className="text-muted-foreground text-sm">Analysis Date: {data.date}</p>
        </div>

        {/* Gap Analysis Summary */}
        <div className="mb-8">
          <h3 className="text-xl font-semibold text-foreground mb-4">Keyword Gap Summary</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <StatCard
              label="Total Keyword Gaps"
              value={formatNumber(data.keyword_gap_analysis.summary.total_keyword_gaps)}
              icon={<Target className="w-6 h-6" />}
            />
            <StatCard
              label="Total Search Volume"
              value={formatNumber(data.keyword_gap_analysis.summary.total_search_volume)}
              icon={<TrendingUp className="w-6 h-6" />}
            />
            <StatCard
              label="Quick Wins"
              value={formatNumber(data.keyword_gap_analysis.summary.quick_wins)}
              icon={<Zap className="w-6 h-6" />}
            />
            <StatCard
              label="High Value Targets"
              value={formatNumber(data.keyword_gap_analysis.summary.high_value_targets)}
              icon={<Award className="w-6 h-6" />}
            />
          </div>
        </div>

        {/* Competitor Comparison */}
        <div className="mb-8">
          <h3 className="text-xl font-semibold text-foreground mb-4">Domain Comparison</h3>
          <div className="bg-card border border-border rounded-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-muted">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Domain
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      DR
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Backlinks
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Ref Domains
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Organic Keywords
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Organic Traffic
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-card divide-y divide-border">
                  <tr className="bg-accent/50">
                    <td className="px-6 py-4 text-sm font-semibold text-foreground">
                      {data.base_domain} (Your Site)
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-foreground">
                      {data.base_metrics.dr}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-foreground">
                      {formatNumber(data.base_metrics.backlinks)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-foreground">
                      {formatNumber(data.base_metrics.ref_domains)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-foreground">
                      {formatNumber(data.base_metrics.organic_keywords)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-foreground">
                      {formatNumber(data.base_metrics.organic_traffic)}
                    </td>
                  </tr>
                  {data.competitors.map((competitor, index) => (
                    <tr key={index} className="hover:bg-accent transition-colors">
                      <td className="px-6 py-4 text-sm text-foreground">
                        {competitor.domain}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-foreground">
                        {competitor.metrics.dr}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-foreground">
                        {formatNumber(competitor.metrics.backlinks)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-foreground">
                        {formatNumber(competitor.metrics.ref_domains)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-foreground">
                        {formatNumber(competitor.metrics.organic_keywords)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-foreground">
                        {formatNumber(competitor.metrics.organic_traffic)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Keyword Opportunities */}
        <div className="mb-8">
          <h3 className="text-xl font-semibold text-foreground mb-4">Keyword Opportunities</h3>
          <div className="bg-card border border-border rounded-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-muted">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Keyword
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Competitor
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Position
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Search Volume
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Est. Traffic
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Opportunity
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-card divide-y divide-border">
                  {data.keyword_gap_analysis.keywords.map((keyword, index) => (
                    <tr key={index} className="hover:bg-accent transition-colors">
                      <td className="px-6 py-4 text-sm text-foreground">
                        {keyword.keyword}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-foreground">
                        {keyword.competitor_domain}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-foreground">
                        #{keyword.competitor_position}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-foreground">
                        {formatNumber(keyword.search_volume)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-foreground">
                        {formatNumber(keyword.est_traffic)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <div className="flex-1 bg-muted rounded-full h-2">
                            <div
                              className="bg-primary h-2 rounded-full"
                              style={{ width: `${keyword.opportunity_score}%` }}
                            />
                          </div>
                          <span className="text-sm text-foreground">
                            {keyword.opportunity_score}
                          </span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

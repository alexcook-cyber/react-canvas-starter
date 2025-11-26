import React from 'react';
import { SeoData } from '../types';
import { StatCard } from './StatCard';
import { TrendingUp, Link2, Search, DollarSign, BarChart3, Users } from 'lucide-react';

interface ResultsProps {
  data: SeoData[];
}

export const Results: React.FC<ResultsProps> = ({ data }) => {
  if (!data || data.length === 0) {
    return null;
  }

  const seoData = data[0];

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
          <h2 className="text-3xl font-bold text-foreground mb-2">{seoData.domain}</h2>
          <p className="text-muted-foreground">Analysis Date: {seoData.date}</p>
        </div>

        {/* Authority Metrics */}
        <div className="mb-8">
          <h3 className="text-xl font-semibold text-foreground mb-4">Authority Metrics</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <StatCard
              label="Domain Rating (DR)"
              value={seoData.dr}
              icon={<BarChart3 className="w-6 h-6" />}
            />
            <StatCard
              label="URL Rating (UR)"
              value={seoData.ur}
              icon={<TrendingUp className="w-6 h-6" />}
            />
            <StatCard
              label="Ahrefs Rank (AR)"
              value={formatNumber(seoData.ar)}
              icon={<Users className="w-6 h-6" />}
            />
          </div>
        </div>

        {/* Backlinks */}
        <div className="mb-8">
          <h3 className="text-xl font-semibold text-foreground mb-4">Backlink Profile</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <StatCard
              label="Total Backlinks"
              value={formatNumber(seoData.backlinks)}
              icon={<Link2 className="w-6 h-6" />}
            />
            <StatCard
              label="Referring Domains"
              value={formatNumber(seoData.ref_domains)}
              icon={<Users className="w-6 h-6" />}
            />
          </div>
        </div>

        {/* Organic Traffic */}
        <div className="mb-8">
          <h3 className="text-xl font-semibold text-foreground mb-4">Organic Performance</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <StatCard
              label="Organic Keywords"
              value={formatNumber(seoData.organic_keywords)}
              icon={<Search className="w-6 h-6" />}
            />
            <StatCard
              label="Organic Traffic"
              value={formatNumber(seoData.organic_traffic)}
              icon={<TrendingUp className="w-6 h-6" />}
            />
            <StatCard
              label="Organic Value"
              value={`$${formatNumber(seoData.organic_value)}`}
              icon={<DollarSign className="w-6 h-6" />}
            />
          </div>
        </div>

        {/* Paid Performance */}
        <div className="mb-8">
          <h3 className="text-xl font-semibold text-foreground mb-4">Paid Performance</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <StatCard
              label="Paid Keywords"
              value={formatNumber(seoData.paid_keywords)}
              icon={<Search className="w-6 h-6" />}
            />
            <StatCard
              label="Paid Traffic"
              value={formatNumber(seoData.paid_traffic)}
              icon={<TrendingUp className="w-6 h-6" />}
            />
            <StatCard
              label="Paid Cost"
              value={`$${formatNumber(seoData.paid_cost)}`}
              icon={<DollarSign className="w-6 h-6" />}
            />
          </div>
        </div>

        {/* Top Keywords */}
        {seoData.top_keywords && seoData.top_keywords.length > 0 && (
          <div className="mb-8">
            <h3 className="text-xl font-semibold text-foreground mb-4">Top Ranking Keywords</h3>
            <div className="bg-card border border-border rounded-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-muted">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                        Keyword
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                        Position
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                        Search Volume
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                        CPC
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                        Difficulty
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                        Est. Traffic
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-card divide-y divide-border">
                    {seoData.top_keywords.map((keyword, index) => (
                      <tr key={index} className="hover:bg-accent transition-colors">
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-foreground">
                          {keyword.keyword}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-foreground">
                          {keyword.position}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-foreground">
                          {formatNumber(keyword.search_volume)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-foreground">
                          ${keyword.cpc?.toFixed(2) || 'N/A'}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-foreground">
                          {keyword.difficulty}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-foreground">
                          {formatNumber(keyword.est_traffic || 0)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

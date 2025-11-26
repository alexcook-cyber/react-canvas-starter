import { SeoData, KeywordAnalysis, CompetitorAnalysisResult } from '../types';

// Mock SEO service - replace with actual API calls when ready
export const analyzeDomain = async (url: string): Promise<SeoData[]> => {
  // Simulate API call delay
  await new Promise(resolve => setTimeout(resolve, 1500));
  
  const domain = new URL(url).hostname.replace('www.', '');
  
  // Mock data for demonstration
  const mockData: SeoData = {
    domain,
    date: new Date().toISOString().split('T')[0],
    dr: Math.floor(Math.random() * 100),
    ur: Math.floor(Math.random() * 100),
    ar: Math.floor(Math.random() * 10),
    backlinks: Math.floor(Math.random() * 100000),
    ref_domains: Math.floor(Math.random() * 10000),
    organic_keywords: Math.floor(Math.random() * 50000),
    organic_traffic: Math.floor(Math.random() * 1000000),
    organic_value: Math.floor(Math.random() * 500000),
    paid_keywords: Math.floor(Math.random() * 5000),
    paid_traffic: Math.floor(Math.random() * 100000),
    paid_cost: Math.floor(Math.random() * 50000),
    keyword_overview: {
      total_keywords: Math.floor(Math.random() * 50000),
      total_est_traffic: Math.floor(Math.random() * 1000000),
      avg_position: Math.random() * 20 + 1,
      top_10_keywords: Math.floor(Math.random() * 5000),
      top_20_keywords: Math.floor(Math.random() * 10000),
    },
    top_keywords: Array.from({ length: 10 }, (_, i) => ({
      keyword: `top keyword ${i + 1} for ${domain}`,
      position: Math.floor(Math.random() * 20) + 1,
      search_volume: Math.floor(Math.random() * 100000),
      cpc: Math.random() * 10,
      difficulty: Math.floor(Math.random() * 100),
      est_traffic: Math.floor(Math.random() * 10000),
    })),
  };

  return [mockData];
};

export const analyzeKeyword = async (keyword: string): Promise<KeywordAnalysis[]> => {
  await new Promise(resolve => setTimeout(resolve, 1500));
  
  const mockAnalysis: KeywordAnalysis = {
    keyword,
    date: new Date().toISOString().split('T')[0],
    overview: {
      search_volume: Math.floor(Math.random() * 100000),
      competition: Math.random(),
      competition_level: ['Low', 'Medium', 'High'][Math.floor(Math.random() * 3)],
      cpc: Math.random() * 10,
      monthly_searches: Array.from({ length: 12 }, (_, i) => ({
        year: new Date().getFullYear(),
        month: i + 1,
        search_volume: Math.floor(Math.random() * 100000),
      })),
    },
    matching_terms: {
      total_count: Math.floor(Math.random() * 100),
      total_search_volume: Math.floor(Math.random() * 500000),
      avg_competition: Math.random(),
      keywords: Array.from({ length: 5 }, (_, i) => ({
        keyword: `${keyword} variant ${i + 1}`,
        search_volume: Math.floor(Math.random() * 10000),
        competition: Math.random(),
        competition_level: ['Low', 'Medium', 'High'][Math.floor(Math.random() * 3)],
        cpc: Math.random() * 5,
      })),
    },
    related_terms: {
      total_count: Math.floor(Math.random() * 150),
      total_search_volume: Math.floor(Math.random() * 700000),
      avg_competition: Math.random(),
      keywords: Array.from({ length: 5 }, (_, i) => ({
        keyword: `related to ${keyword} ${i + 1}`,
        search_volume: Math.floor(Math.random() * 15000),
        competition: Math.random(),
        competition_level: ['Low', 'Medium', 'High'][Math.floor(Math.random() * 3)],
        cpc: Math.random() * 7,
      })),
    },
    keyword_ideas: {
      total_count: Math.floor(Math.random() * 200),
      total_search_volume: Math.floor(Math.random() * 1000000),
      avg_competition: Math.random(),
      keywords: Array.from({ length: 5 }, (_, i) => ({
        keyword: `${keyword} idea ${i + 1}`,
        search_volume: Math.floor(Math.random() * 20000),
        competition: Math.random(),
        competition_level: ['Low', 'Medium', 'High'][Math.floor(Math.random() * 3)],
        cpc: Math.random() * 8,
      })),
    },
    summary: {
      total_suggestions: Math.floor(Math.random() * 500),
      total_search_volume_all: Math.floor(Math.random() * 2000000),
      high_volume_keywords: Math.floor(Math.random() * 100),
      low_competition_keywords: Math.floor(Math.random() * 200),
    },
  };

  return [mockAnalysis];
};

export const analyzeCompetitors = async (
  baseDomain: string,
  competitors: string[]
): Promise<CompetitorAnalysisResult> => {
  await new Promise(resolve => setTimeout(resolve, 2000));

  const createMockMetrics = () => ({
    dr: Math.floor(Math.random() * 100),
    ur: Math.floor(Math.random() * 100),
    ar: Math.floor(Math.random() * 10),
    backlinks: Math.floor(Math.random() * 100000),
    ref_domains: Math.floor(Math.random() * 10000),
    organic_keywords: Math.floor(Math.random() * 50000),
    organic_traffic: Math.floor(Math.random() * 1000000),
    organic_value: Math.floor(Math.random() * 500000),
    paid_keywords: Math.floor(Math.random() * 5000),
    paid_traffic: Math.floor(Math.random() * 100000),
    paid_cost: Math.floor(Math.random() * 50000),
  });

  const mockResult: CompetitorAnalysisResult = {
    date: new Date().toISOString().split('T')[0],
    base_domain: baseDomain,
    base_metrics: createMockMetrics(),
    competitors: competitors.map(domain => ({
      domain,
      metrics: createMockMetrics(),
    })),
    keyword_gap_analysis: {
      summary: {
        total_keyword_gaps: Math.floor(Math.random() * 500),
        total_search_volume: Math.floor(Math.random() * 1000000),
        total_est_traffic: Math.floor(Math.random() * 500000),
        avg_competition: Math.random(),
        quick_wins: Math.floor(Math.random() * 50),
        high_value_targets: Math.floor(Math.random() * 100),
      },
      keywords: Array.from({ length: 15 }, (_, i) => ({
        keyword: `opportunity keyword ${i + 1}`,
        competitor_domain: competitors[Math.floor(Math.random() * competitors.length)],
        competitor_position: Math.floor(Math.random() * 10) + 1,
        search_volume: Math.floor(Math.random() * 50000),
        competition: Math.random(),
        cpc: Math.random() * 10,
        est_traffic: Math.floor(Math.random() * 10000),
        opportunity_score: Math.floor(Math.random() * 100),
      })),
    },
  };

  return mockResult;
};

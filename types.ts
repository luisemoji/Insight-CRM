
export interface FunnelData {
  name: string;
  value: number;
  fill: string;
}

export interface PieData {
  name: string;
  value: number;
}

export interface BarData {
  name: string;
  clicks: number;
  conversions: number;
}

export interface Activity {
  day: string;
  hours: { hour: string; value: number }[];
}

export interface RecentActivityItem {
  id: number;
  user: {
    name: string;
    avatar: string;
  };
  action: string;
  target: string;
  time: string;
}

export enum WidgetType {
  KeyMetrics = 'KEY_METRICS',
  SalesFunnel = 'SALES_FUNNEL',
  LeadSources = 'LEAD_SOURCES',
  CampaignPerformance = 'CAMPAIGN_PERFORMANCE',
  ActivityHeatmap = 'ACTIVITY_HEATMAP',
  RecentActivity = 'RECENT_ACTIVITY',
  AIInsights = 'AI_INSIGHTS',
}

export interface WidgetConfig {
  id: WidgetType;
  title: string;
  gridSpan: number;
}

export interface Customer {
  id: number;
  name: string;
  email: string;
  company: string;
  status: 'Lead' | 'Active' | 'Churned';
  signupDate: string;
  avatar: string;
}

export interface RevenueData {
  month: string;
  revenue: number;
}

export interface DealStageData {
  stage: string;
  count: number;
}

export interface AIRecommendation {
  title: string;
  description: string;
  priority: 'High' | 'Medium' | 'Low';
}

export type DateRangeOption = '7D' | '30D' | '90D' | '12M' | 'YTD' | 'CUSTOM';

export interface DateRange {
  option: DateRangeOption;
  label: string;
}

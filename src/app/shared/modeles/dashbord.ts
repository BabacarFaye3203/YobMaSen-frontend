export interface DashboardStats {
  mrr: number;
  mrrGrowth: number;
  activeCustomers: number;
  customerGrowth: number;
  newCustomers: number;
  retentionRate: number;
  retentionChange: number;
  arpu: number;
  arpuGrowth: number;
  churnRate: number;
  ltv: number;
  ltvMonths: number;
}

export interface RevenueDataPoint {
  date: string;
  revenue: number;
  customers: number;
}


export interface Partnership {
  activeBrands: number;
  inviteBrands: number;
}

export interface DashboardMetric {
  id: number;
  date: string;
  clicks: number;
  detailsPageViews: number;
  addToCarts: number;
  salesCommission: number;
  conversionRate: number;
  earningsPerClick: number;
}

export interface MonthlyData {
  month: string;
  clicks: number;
  dpvs: number;
  atcs: number;
  conversion: number;
  sales: number;
  commission: number;
}

export interface Product {
  id: number;
  name: string;
  brand: string;
  price: number;
  category: string;
  image: string;
  description: string;
  rating: number;
  stock: number;
  status: 'active' | 'invite' | 'inactive';
  commission?: number;
  commissionRate?: number;
}

export interface AppState {
  partnerships: Partnership | null;
  dashboardMetrics: DashboardMetric[];
  monthlyData: MonthlyData[];
  products: Product[];
  loading: boolean;
  error: string | null;
  dateRange: {
    start: string;
    end: string;
  };
}

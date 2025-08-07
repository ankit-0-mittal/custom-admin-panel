import axios from "axios";
import { Partnership, DashboardMetric, MonthlyData, Product } from "../types";

const API_BASE_URL = "http://localhost:3000";

export const fetchPartnerships = async (): Promise<Partnership> => {
  const response = await axios.get(`${API_BASE_URL}/partnerships`);
  return response.data;
};

export const fetchDashboardMetrics = async (
  startDate?: string,
  endDate?: string,
  marketplace?: string
): Promise<DashboardMetric[]> => {
  let url = `${API_BASE_URL}/dashboardMetrics`;
  const params = new URLSearchParams();
  
  if (startDate) params.append('startDate', startDate);
  if (endDate) params.append('endDate', endDate);
  if (marketplace) params.append('marketplace', marketplace);
  
  if (params.toString()) {
    url += `?${params.toString()}`;
  }
  
  const response = await axios.get(url);
  return response.data;
};

export const fetchMonthlyData = async (
  filterBy?: string,
  startDate?: string,
  endDate?: string
): Promise<MonthlyData[]> => {
  let url = `${API_BASE_URL}/monthlyData`;
  const params = new URLSearchParams();
  
  if (filterBy) params.append('filterBy', filterBy);
  if (startDate) params.append('startDate', startDate);
  if (endDate) params.append('endDate', endDate);
  
  if (params.toString()) {
    url += `?${params.toString()}`;
  }
  
  const response = await axios.get(url);
  return response.data;
};

export const fetchProducts = async (): Promise<Product[]> => {
  const response = await axios.get(`${API_BASE_URL}/products`);
  return response.data;
};

// New API endpoints for filtered data
export const fetchFilteredDashboardData = async (
  startDate: string,
  endDate: string,
  marketplace?: string
) => {
  const response = await axios.get(`${API_BASE_URL}/dashboardMetrics`, {
    params: { startDate, endDate, marketplace }
  });
  return response.data;
};

export const fetchFilteredMonthlyData = async (
  startDate: string,
  endDate: string,
  filterBy?: string
) => {
  const response = await axios.get(`${API_BASE_URL}/monthlyData`, {
    params: { startDate, endDate, filterBy }
  });
  return response.data;
};

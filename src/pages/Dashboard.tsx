import React, { useEffect, useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { fetchPartnerships, fetchDashboardMetrics, fetchMonthlyData } from '../services/api';
import { formatValue, formatChange, formatCurrency } from '../utils/formatters';
import TabbedBarChartComponent from '../components/TabbedBarChartComponent';
import DateRangePicker from '../components/DateRangePicker';
import ApplicantDetailsModal from '../components/ApplicantDetailsModal';
import ModernCard from '../components/ModernCard';

const Dashboard: React.FC = () => {
  const { state, dispatch } = useAppContext();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedApplicant, setSelectedApplicant] = useState<{
    name: string;
    email: string;
    phone: string;
    resumeUrl?: string;
  } | null>(null);

  const [marketplace, setMarketplace] = useState<string>('');
  const [graphFilter, setGraphFilter] = useState<string>('');

  useEffect(() => {
    loadData();
  }, [state.dateRange, marketplace, graphFilter]);

  const loadData = async () => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });

      const [partnerships, metrics, monthly] = await Promise.all([
        fetchPartnerships(),
        fetchDashboardMetrics(state.dateRange.start, state.dateRange.end, marketplace),
        fetchMonthlyData(graphFilter, state.dateRange.start, state.dateRange.end)
      ]);

      dispatch({ type: 'SET_PARTNERSHIPS', payload: partnerships });
      dispatch({ type: 'SET_DASHBOARD_METRICS', payload: metrics });
      dispatch({ type: 'SET_MONTHLY_DATA', payload: monthly });
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'Failed to load dashboard data' });
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  const handleDateRangeChange = (start: string, end: string) => {
    dispatch({ type: 'SET_DATE_RANGE', payload: { start, end } });
  };

  const handleMarketplaceChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setMarketplace(event.target.value);
  };


  if (state.loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  const totalClicks = state.dashboardMetrics.reduce((sum, metric) => sum + metric.clicks, 0);
  const totalSales = state.dashboardMetrics.reduce((sum, metric) => sum + metric.salesCommission, 0);
  const totalDetailsPageViews = state.dashboardMetrics.reduce((sum, metric) => sum + metric.detailsPageViews, 0);
  const totalAddToCarts = state.dashboardMetrics.reduce((sum, metric) => sum + metric.addToCarts, 0);

  const avgConversionRate = state.dashboardMetrics.length > 0
    ? (state.dashboardMetrics.reduce((sum, metric) => sum + metric.conversionRate, 0) / state.dashboardMetrics.length).toFixed(2)
    : "0";

  const avgEarningsPerClick = state.dashboardMetrics.length > 0
    ? (state.dashboardMetrics.reduce((sum, metric) => sum + metric.earningsPerClick, 0) / state.dashboardMetrics.length).toFixed(2)
    : "0";

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Dashboard Analytics</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <DateRangePicker
            startDate={state.dateRange.start}
            endDate={state.dateRange.end}
            onChange={handleDateRangeChange}
          />
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Marketplace</label>
            <select
              value={marketplace}
              onChange={handleMarketplaceChange}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">All Marketplaces</option>
              <option value="amazon">Amazon</option>
              <option value="ebay">eBay</option>
              <option value="shopify">Shopify</option>
              <option value="walmart">Walmart</option>
            </select>
          </div>
        
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="md:col-span-1">
            <ModernCard
              title="Active Brands"
              value={state.partnerships?.activeBrands || 0}
              change="+5 this month"
              changeType="increase"
              icon={
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 7v4a1 1 0 001 1h3m10-5v4a1 1 0 01-1 1h-3m-6 4h6m-6 0v4m6-4v4m-6 0H4a1 1 0 01-1-1v-4m16-4h-3a1 1 0 00-1 1v4m4-4v4a1 1 0 01-1 1h-3m-6 0h6" />
                </svg>
              }
              color="from-green-500 to-emerald-600"
            />
          </div>
          <div className="md:col-span-1">
            <ModernCard
              title="Invite Brands"
              value={state.partnerships?.inviteBrands || 0}
              change="+3 pending"
              changeType="increase"
              icon={
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                </svg>
              }
              color="from-blue-500 to-cyan-600"
            />
          </div>
          <div className="md:col-span-1"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <ModernCard
            title="Total Clicks"
            value={formatValue(totalClicks)}
            change={formatChange(totalClicks)}
            changeType={totalClicks > 0 ? "increase" : "decrease"}
            icon={<div className="h-8 w-8 bg-blue-500 rounded-full" />}
            color="from-blue-500 to-cyan-600"
          />
          <ModernCard
            title="Total Sales"
            value={formatCurrency(totalSales)}
            change={formatChange(totalSales)}
            changeType={totalSales > 0 ? "increase" : "decrease"}
            icon={<div className="h-8 w-8 bg-green-500 rounded-full" />}
            color="from-green-500 to-emerald-600"
          />
          <ModernCard
            title="Details Page Views"
            value={formatValue(totalDetailsPageViews)}
            change={formatChange(totalDetailsPageViews)}
            changeType={totalDetailsPageViews > 0 ? "increase" : "decrease"}
            icon={<div className="h-8 w-8 bg-purple-500 rounded-full" />}
            color="from-purple-500 to-violet-600"
          />
          <ModernCard
            title="Add to Carts"
            value={formatValue(totalAddToCarts)}
            change={formatChange(totalAddToCarts)}
            changeType={totalAddToCarts > 0 ? "increase" : "decrease"}
            icon={<div className="h-8 w-8 bg-orange-500 rounded-full" />}
            color="from-orange-500 to-amber-600"
          />
          <ModernCard
            title="Avg Conversion Rate"
            value={`${avgConversionRate}%`}
            change={`${avgConversionRate}%`}
            changeType={parseFloat(avgConversionRate) > 0 ? "increase" : "decrease"}
            icon={<div className="h-8 w-8 bg-red-500 rounded-full" />}
            color="from-red-500 to-rose-600"
          />
          <ModernCard
            title="Avg Earnings/Click"
            value={`$${avgEarningsPerClick}`}
            change={`$${avgEarningsPerClick}`}
            changeType={parseFloat(avgEarningsPerClick) > 0 ? "increase" : "decrease"}
            icon={<div className="h-8 w-8 bg-indigo-500 rounded-full" />}
            color="from-indigo-500 to-violet-600"
          />
        </div>

        <TabbedBarChartComponent
          tabs={[
            {
              id: 'commission',
              title: 'Commission in $',
              data: state.monthlyData.map(item => ({
                label: item.month,
                value: item.commission
              })),
              color: '59, 130, 246'
            },
            {
              id: 'sales',
              title: 'Sales in $',
              data: state.monthlyData.map(item => ({
                label: item.month,
                value: item.sales
              })),
              color: '16, 185, 129'
            },
            {
              id: 'conversion',
              title: 'Conversion in $',
              data: state.monthlyData.map(item => ({
                label: item.month,
                value: item.conversion
              })),
              color: '245, 158, 11'
            },
            {
              id: 'clicks',
              title: 'Monthly Clicks',
              data: state.monthlyData.map(item => ({
                label: item.month,
                value: item.clicks
              })),
              color: '139, 92, 246'
            },
            {
              id: 'dpvs',
              title: 'Monthly DPVs',
              data: state.monthlyData.map(item => ({
                label: item.month,
                value: item.dpvs
              })),
              color: '239, 68, 68'
            },
            {
              id: 'atcs',
              title: 'Monthly ATCs',
              data: state.monthlyData.map(item => ({
                label: item.month,
                value: item.atcs
              })),
              color: '99, 102, 241'
            }
          ]}
          mainTitle="Comprehensive Performance Analytics"
        />

        <ApplicantDetailsModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          applicant={selectedApplicant}
        />
      </div>
    </div>
  );
};

export default Dashboard;

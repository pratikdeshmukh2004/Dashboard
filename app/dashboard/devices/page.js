'use client';

import { useQuery } from '@tanstack/react-query';
import DeviceTable from '@/components/DeviceTable';

async function fetchDashboardData() {
  const res = await fetch('/api/dashboard');
  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }
  return res.json();
}

export default function DevicesPage() {
  const { data: dashboardData, isLoading, error } = useQuery({
    queryKey: ['dashboard'],
    queryFn: fetchDashboardData,
    refetchInterval: 30000, // Refetch every 30 seconds
  });

  if (error) {
    return (
      <div className="p-6 bg-red-50 border border-red-200 rounded-xl">
        <h2 className="text-lg font-semibold text-red-800 mb-2">Error Loading Devices</h2>
        <p className="text-red-600">{error.message}</p>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Device Management</h1>
        <div className="bg-white p-6 rounded-lg shadow border border-gray-200 animate-pulse">
          <div className="h-64 bg-gray-200 rounded"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Device Management</h1>
        <div className="text-sm text-gray-500">
          Auto-refreshing every 30s
        </div>
      </div>
      
      <DeviceTable data={dashboardData.data} />
    </div>
  );
}

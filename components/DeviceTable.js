'use client';

import { useState, useMemo } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const ITEMS_PER_PAGE = 10;

export default function DeviceTable({ data }) {
  const [pillarFilter, setPillarFilter] = useState('All');
  const [locationSearch, setLocationSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [alertFilter, setAlertFilter] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);

  // Extract Unique Options
  const uniquePillars = useMemo(() => {
    const pillars = data.map(d => d["Pillar Id"]).filter(Boolean);
    return [...new Set(pillars)].sort();
  }, [data]);

  // Filter Data
  const filteredData = useMemo(() => {
    return data.filter(device => {
      const matchesPillar = pillarFilter === 'All' || device["Pillar Id"] === pillarFilter;
      
      const matchesLocation = locationSearch === '' || 
        (device["Location"] && String(device["Location"]).toLowerCase().includes(locationSearch.toLowerCase()));
      
      const matchesStatus = 
        statusFilter === 'All' || 
        (statusFilter === 'ON' && device.Relay_R === 'ON') ||
        (statusFilter === 'OFF' && device.Relay_R === 'OFF');

      const matchesAlert = 
        alertFilter === 'All' ||
        (alertFilter === 'High Voltage' && device.Alerts === 'High Voltage') ||
        (alertFilter === 'Low Voltage' && device.Alerts === 'Low Voltage') ||
        (alertFilter === 'None' && (!device.Alerts || device.Alerts === "No Alert" || device.Alerts === ""));

      return matchesPillar && matchesLocation && matchesStatus && matchesAlert;
    });
  }, [data, pillarFilter, locationSearch, statusFilter, alertFilter]);

  // Pagination
  const totalPages = Math.ceil(filteredData.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentData = filteredData.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const handleFilterChange = (setter) => (e) => {
    setter(e.target.value);
    setCurrentPage(1);
  };

  return (
    <div className="space-y-6">
      {/* Filters */}
      <div className="bg-white p-3 md:p-4 rounded-lg border border-gray-200">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
          {/* Pillar Filter */}
          <div>
            <label htmlFor="pillar-filter" className="block text-sm font-medium text-gray-700 mb-1">Pillar ID</label>
            <select
              id="pillar-filter"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 text-sm text-gray-900"
              value={pillarFilter}
              onChange={handleFilterChange(setPillarFilter)}
            >
              <option value="All">All Pillars</option>
              {uniquePillars.map(id => (
                <option key={id} value={id}>{id}</option>
              ))}
            </select>
          </div>

          {/* Location Search */}
          <div>
            <label htmlFor="location-search" className="block text-sm font-medium text-gray-700 mb-1">Location</label>
            <input
              id="location-search"
              type="text"
              placeholder="Search location..."
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 text-sm text-gray-900"
              value={locationSearch}
              onChange={(e) => {
                setLocationSearch(e.target.value);
                setCurrentPage(1);
              }}
            />
          </div>

          {/* Status Filter */}
          <div>
            <label htmlFor="status-filter" className="block text-sm font-medium text-gray-700 mb-1">Status</label>
            <select
              id="status-filter"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 text-sm text-gray-900"
              value={statusFilter}
              onChange={handleFilterChange(setStatusFilter)}
            >
              <option value="All">All Status</option>
              <option value="ON">ON</option>
              <option value="OFF">OFF</option>
            </select>
          </div>

          {/* Alert Filter */}
          <div>
            <label htmlFor="alert-filter" className="block text-sm font-medium text-gray-700 mb-1">Alerts</label>
            <select
              id="alert-filter"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 text-sm text-gray-900"
              value={alertFilter}
              onChange={handleFilterChange(setAlertFilter)}
            >
              <option value="All">All Alerts</option>
              <option value="High Voltage">High Voltage</option>
              <option value="Low Voltage">Low Voltage</option>
              <option value="None">No Alerts</option>
            </select>
          </div>
        </div>
        <div className="mt-4 text-sm text-gray-500 text-right">
          Showing {filteredData.length} devices
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto bg-white rounded-lg shadow border border-gray-200">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-3 md:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Pillar ID</th>
              <th className="px-3 md:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden sm:table-cell">Location</th>
              <th className="px-3 md:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              <th className="px-3 md:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden md:table-cell">Load (kW)</th>
              <th className="px-3 md:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden md:table-cell">Energy (kWh)</th>
              <th className="px-3 md:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden lg:table-cell">Last Update</th>
              <th className="px-3 md:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Alerts</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {currentData.map((device) => (
              <tr key={device.id || device["Pillar Id"]} className="hover:bg-gray-50">
                <td className="px-3 md:px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  <div className="flex flex-col">
                    <span>{device["Pillar Id"]}</span>
                    <span className="sm:hidden text-xs text-gray-500">{String(device["Location"] || '-')}</span>
                  </div>
                </td>
                <td className="px-3 md:px-6 py-4 text-sm text-gray-500 hidden sm:table-cell">
                  {String(device["Location"] || '-')}
                </td>
                <td className="px-3 md:px-6 py-4 whitespace-nowrap">
                  <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                    device.Relay_R === 'ON' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                  }`}>
                    {device.Relay_R === 'ON' ? 'ON' : 'OFF'}
                  </span>
                  <div className="md:hidden mt-1 text-xs text-gray-500">
                    Load: {device["Total Load"] || '0'} kW
                  </div>
                </td>
                <td className="px-3 md:px-6 py-4 whitespace-nowrap text-sm text-gray-500 hidden md:table-cell">
                  {device["Total Load"] || '0'}
                </td>
                <td className="px-3 md:px-6 py-4 whitespace-nowrap text-sm text-gray-500 hidden md:table-cell">
                  {device["Total Energy Consumed (kWh)"] || '0'}
                </td>
                <td className="px-3 md:px-6 py-4 whitespace-nowrap text-sm text-gray-500 hidden lg:table-cell">
                  {device["Last communicated time"]}
                </td>
                <td className="px-3 md:px-6 py-4 whitespace-nowrap">
                  {device.Alerts && device.Alerts !== "No Alert" && device.Alerts !== "" ? (
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      device.Alerts.includes('High') ? 'bg-red-100 text-red-800' : 'bg-orange-100 text-orange-800'
                    }`}>
                      {device.Alerts}
                    </span>
                  ) : (
                    <span className="text-gray-400 text-xs">None</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between border-t border-gray-200 bg-white px-3 md:px-4 py-3 sm:px-6">
        <div className="flex flex-1 justify-between sm:hidden">
          <button
            onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="relative inline-flex items-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50"
          >
            Previous
          </button>
          <button
            onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className="relative ml-3 inline-flex items-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50"
          >
            Next
          </button>
        </div>
        <div className="hidden sm:flex sm:flex-1 sm:items-center sm:justify-between">
          <div>
            <p className="text-sm text-gray-700">
              Showing <span className="font-medium">{startIndex + 1}</span> to <span className="font-medium">{Math.min(startIndex + ITEMS_PER_PAGE, filteredData.length)}</span> of{' '}
              <span className="font-medium">{filteredData.length}</span> results
            </p>
          </div>
          <div>
            <nav className="isolate inline-flex -space-x-px rounded-md shadow-sm" aria-label="Pagination">
              <button
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="relative inline-flex items-center rounded-l-md px-2 py-2 text-gray-400 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus:z-20 focus:outline-offset-0 disabled:opacity-50"
              >
                <span className="sr-only">Previous</span>
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              
              {/* Simple Page Indicator */}
              <span className="relative inline-flex items-center px-4 py-2 text-sm font-semibold text-gray-900 ring-1 ring-inset ring-gray-300 focus:outline-offset-0">
                Page {currentPage} of {totalPages}
              </span>

              <button
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="relative inline-flex items-center rounded-r-md px-2 py-2 text-gray-400 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus:z-20 focus:outline-offset-0 disabled:opacity-50"
              >
                <span className="sr-only">Next</span>
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </nav>
          </div>
        </div>
      </div>
    </div>
  );
}

'use client';

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

export default function DashboardLineCharts({ data }) {
  if (!data || data.length === 0) {
    return null;
  }

  // Process data for voltage trends (sample top 10 devices)
  const voltageData = data.slice(0, 10).map((d, index) => ({
    device: d["Pillar Id"].substring(d["Pillar Id"].length - 4),
    voltR: parseFloat(d["Volt_R"] || 0),
    voltY: parseFloat(d["Volt_Y"] || 0),
    voltB: parseFloat(d["Volt_B"] || 0),
  }));

  // Process data for current consumption trends
  const currentData = data.slice(0, 10).map((d, index) => ({
    device: d["Pillar Id"].substring(d["Pillar Id"].length - 4),
    currR: parseFloat(d["Curr_R"] || 0),
    currY: parseFloat(d["Curr_Y"] || 0),
    currB: parseFloat(d["Curr_B"] || 0),
  }));

  // Process data for energy consumption trends
  const energyData = [...data]
    .sort((a, b) => parseFloat(b["Total Energy Consumed (kWh)"] || 0) - parseFloat(a["Total Energy Consumed (kWh)"] || 0))
    .slice(0, 10)
    .map(d => ({
      device: d["Pillar Id"].substring(d["Pillar Id"].length - 4),
      energy: parseFloat(d["Total Energy Consumed (kWh)"] || 0),
      load: parseFloat(d["Total Load"] || 0),
    }));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6 mb-6">
      {/* Voltage Trends */}
      <div className="bg-white p-4 md:p-6 rounded-xl shadow-sm">
        <h3 className="text-base md:text-lg font-semibold text-gray-900 mb-4">Voltage Trends (V)</h3>
        <div className="h-56 md:h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={voltageData}
              margin={{ top: 5, right: 10, left: 0, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis 
                dataKey="device" 
                tick={{ fontSize: 11 }}
                angle={-45}
                textAnchor="end"
                height={60}
              />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Legend wrapperStyle={{ fontSize: '12px' }} />
              <Line 
                type="monotone" 
                dataKey="voltR" 
                stroke="#ef4444" 
                strokeWidth={2}
                name="R Phase"
                dot={{ r: 3 }}
              />
              <Line 
                type="monotone" 
                dataKey="voltY" 
                stroke="#f59e0b" 
                strokeWidth={2}
                name="Y Phase"
                dot={{ r: 3 }}
              />
              <Line 
                type="monotone" 
                dataKey="voltB" 
                stroke="#3b82f6" 
                strokeWidth={2}
                name="B Phase"
                dot={{ r: 3 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Current Consumption Trends */}
      <div className="bg-white p-4 md:p-6 rounded-xl shadow-sm">
        <h3 className="text-base md:text-lg font-semibold text-gray-900 mb-4">Current Consumption (A)</h3>
        <div className="h-56 md:h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={currentData}
              margin={{ top: 5, right: 10, left: 0, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis 
                dataKey="device" 
                tick={{ fontSize: 11 }}
                angle={-45}
                textAnchor="end"
                height={60}
              />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Legend wrapperStyle={{ fontSize: '12px' }} />
              <Line 
                type="monotone" 
                dataKey="currR" 
                stroke="#ef4444" 
                strokeWidth={2}
                name="R Phase"
                dot={{ r: 3 }}
              />
              <Line 
                type="monotone" 
                dataKey="currY" 
                stroke="#f59e0b" 
                strokeWidth={2}
                name="Y Phase"
                dot={{ r: 3 }}
              />
              <Line 
                type="monotone" 
                dataKey="currB" 
                stroke="#3b82f6" 
                strokeWidth={2}
                name="B Phase"
                dot={{ r: 3 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Energy & Load Trends */}
      <div className="bg-white p-4 md:p-6 rounded-xl shadow-sm">
        <h3 className="text-base md:text-lg font-semibold text-gray-900 mb-4">Energy & Load Trends</h3>
        <div className="h-56 md:h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={energyData}
              margin={{ top: 5, right: 10, left: 0, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis 
                dataKey="device" 
                tick={{ fontSize: 11 }}
                angle={-45}
                textAnchor="end"
                height={60}
              />
              <YAxis 
                yAxisId="left"
                tick={{ fontSize: 11 }}
                label={{ value: 'Energy (kWh)', angle: -90, position: 'insideLeft', style: { fontSize: 11 } }}
              />
              <YAxis 
                yAxisId="right"
                orientation="right"
                tick={{ fontSize: 11 }}
                label={{ value: 'Load (kW)', angle: 90, position: 'insideRight', style: { fontSize: 11 } }}
              />
              <Tooltip />
              <Legend wrapperStyle={{ fontSize: '12px' }} />
              <Line 
                yAxisId="left"
                type="monotone" 
                dataKey="energy" 
                stroke="#8b5cf6" 
                strokeWidth={2}
                name="Energy (kWh)"
                dot={{ r: 3 }}
              />
              <Line 
                yAxisId="right"
                type="monotone" 
                dataKey="load" 
                stroke="#10b981" 
                strokeWidth={2}
                name="Load (kW)"
                dot={{ r: 3 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

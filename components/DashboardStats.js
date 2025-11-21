import { Activity, AlertTriangle, Zap, Lightbulb } from 'lucide-react';

export default function DashboardStats({ stats }) {
  const cards = [
    {
      label: 'Total Devices',
      value: stats.totalDevices,
      icon: Activity,
      color: 'text-blue-600',
      bg: 'bg-blue-100',
    },
    {
      label: 'Active Alerts',
      value: stats.activeAlerts,
      icon: AlertTriangle,
      color: 'text-red-600',
      bg: 'bg-red-100',
    },
    {
      label: 'Total Energy (kWh)',
      value: stats.totalEnergy,
      icon: Zap,
      color: 'text-yellow-600',
      bg: 'bg-yellow-100',
    },
    {
      label: 'Lights On',
      value: stats.onLoad,
      icon: Lightbulb,
      color: 'text-green-600',
      bg: 'bg-green-100',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div key={card.label} className="bg-white rounded-xl shadow-sm p-4 md:p-6 flex items-center space-x-3 md:space-x-4">
            <div className={`p-2 md:p-3 rounded-lg ${card.bg}`}>
              <Icon className={`w-5 h-5 md:w-6 md:h-6 ${card.color}`} />
            </div>
            <div>
              <p className="text-xs md:text-sm font-medium text-gray-600">{card.label}</p>
              <p className="text-xl md:text-2xl font-bold text-gray-900">{card.value}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

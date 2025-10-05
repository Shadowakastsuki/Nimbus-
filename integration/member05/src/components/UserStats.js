import React from 'react';

const UserStats = ({ stats }) => {
  if (!stats) return null;

  const statCards = [
    {
      title: 'Total Events',
      value: stats.total_events,
      icon: '📅',
      color: 'text-accent',
      description: 'Events created'
    },
    {
      title: 'Saved Events',
      value: stats.saved_events,
      icon: '⭐',
      color: 'text-neon-green',
      description: 'Favorites saved'
    },
    {
      title: 'Total Alerts',
      value: stats.total_alerts,
      icon: '🔔',
      color: 'text-warning',
      description: 'Notifications received'
    },
    {
      title: 'Unread Alerts',
      value: stats.unread_alerts,
      icon: '🚨',
      color: stats.unread_alerts > 0 ? 'text-error' : 'text-success',
      description: 'Need attention'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {statCards.map((stat, index) => (
        <div key={index} className="card hover:scale-105 transition-transform">
          <div className="flex items-center justify-between mb-4">
            <div className="text-3xl">{stat.icon}</div>
            <div className={`text-3xl font-bold ${stat.color}`}>
              {stat.value}
            </div>
          </div>
          <h3 className="font-semibold text-primary mb-1">{stat.title}</h3>
          <p className="text-secondary text-sm">{stat.description}</p>
        </div>
      ))}
    </div>
  );
};

export default UserStats;

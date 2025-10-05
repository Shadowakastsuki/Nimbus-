import React from 'react';
import { formatRelativeTime, getSeverityColor } from '../utils/api';

const AlertsPanel = ({ alerts, onUpdate }) => {
  const getSeverityIcon = (severity) => {
    const icons = {
      info: 'ℹ️',
      warning: '⚠️',
      critical: '🚨'
    };
    return icons[severity] || icons.info;
  };

  const getAlertTypeIcon = (type) => {
    const icons = {
      weather: '🌤️',
      event: '📅',
      system: '⚙️'
    };
    return icons[type] || icons.system;
  };

  const handleMarkAsRead = async (alertId) => {
    await onUpdate(alertId, { read: true });
  };

  const unreadAlerts = alerts.filter(alert => !alert.read);
  const recentAlerts = alerts.slice(0, 5);

  return (
    <div className="card">
      <div className="card-header">
        <h3 className="card-title">
          <span className="mr-2">🔔</span>
          Recent Alerts
          {unreadAlerts.length > 0 && (
            <span className="ml-2 px-2 py-1 bg-error text-white text-xs rounded-full">
              {unreadAlerts.length}
            </span>
          )}
        </h3>
        <p className="card-subtitle">
          Stay updated with personalized notifications
        </p>
      </div>

      <div className="space-y-3">
        {recentAlerts.length === 0 ? (
          <div className="text-center py-8 text-secondary">
            <div className="text-4xl mb-2">📭</div>
            <p>No alerts yet</p>
            <p className="text-sm">You'll see notifications here when they arrive</p>
          </div>
        ) : (
          recentAlerts.map((alert) => (
            <div
              key={alert.id}
              className={`p-3 rounded-lg border transition-all cursor-pointer ${
                alert.read 
                  ? 'bg-tertiary-bg border-border-color opacity-75' 
                  : 'bg-secondary-bg border-accent glow-pulse'
              }`}
              onClick={() => !alert.read && handleMarkAsRead(alert.id)}
            >
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0">
                  <span className="text-lg">
                    {getAlertTypeIcon(alert.alert_type)}
                  </span>
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2 mb-1">
                    <h4 className="font-semibold text-primary truncate">
                      {alert.title}
                    </h4>
                    <span className="text-xs">
                      {getSeverityIcon(alert.severity)}
                    </span>
                  </div>
                  
                  <p className="text-secondary text-sm mb-2 line-clamp-2">
                    {alert.message}
                  </p>
                  
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted">
                      {formatRelativeTime(alert.created_at)}
                    </span>
                    <span 
                      className="px-2 py-1 rounded text-xs font-medium"
                      style={{ 
                        color: getSeverityColor(alert.severity),
                        backgroundColor: `${getSeverityColor(alert.severity)}20`
                      }}
                    >
                      {alert.severity}
                    </span>
                  </div>
                </div>

                {!alert.read && (
                  <div className="flex-shrink-0">
                    <div className="w-2 h-2 bg-accent rounded-full"></div>
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      {alerts.length > 5 && (
        <div className="card-footer">
          <button className="btn btn-small btn-secondary w-full">
            View All Alerts ({alerts.length})
          </button>
        </div>
      )}
    </div>
  );
};

export default AlertsPanel;

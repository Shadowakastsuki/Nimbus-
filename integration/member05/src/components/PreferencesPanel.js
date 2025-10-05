import React, { useState } from 'react';
import { getActivityIcon } from '../utils/api';

const PreferencesPanel = ({ preferences, onUpdate }) => {
  const [updating, setUpdating] = useState({});

  const activityTypes = [
    { key: 'hiking', label: 'Hiking & Trails', description: 'Outdoor adventures and nature walks' },
    { key: 'concerts', label: 'Concerts & Music', description: 'Live music and performances' },
    { key: 'fishing', label: 'Fishing', description: 'Angling and water activities' },
    { key: 'sports', label: 'Sports Events', description: 'Athletic competitions and games' },
    { key: 'festivals', label: 'Festivals', description: 'Cultural events and celebrations' },
    { key: 'outdoor', label: 'Outdoor Activities', description: 'General outdoor events' },
    { key: 'indoor', label: 'Indoor Events', description: 'Indoor activities and venues' }
  ];

  const getPreference = (activityType) => {
    return preferences.find(p => p.activity_type === activityType) || {
      activity_type: activityType,
      enabled: false,
      notification_enabled: false
    };
  };

  const handleToggle = async (activityType, field, value) => {
    setUpdating({ ...updating, [activityType]: true });
    
    try {
      const currentPref = getPreference(activityType);
      const updateData = {
        activity_type: activityType,
        enabled: field === 'enabled' ? value : currentPref.enabled,
        notification_enabled: field === 'notification_enabled' ? value : currentPref.notification_enabled
      };

      await onUpdate(activityType, updateData);
    } catch (error) {
      console.error('Failed to update preference:', error);
    } finally {
      setUpdating({ ...updating, [activityType]: false });
    }
  };

  return (
    <div className="card">
      <div className="card-header">
        <h3 className="card-title">
          <span className="mr-2">⚙️</span>
          Activity Preferences
        </h3>
        <p className="card-subtitle">
          Customize your event recommendations and notifications
        </p>
      </div>

      <div className="space-y-4">
        {activityTypes.map((activity) => {
          const pref = getPreference(activity.key);
          const isUpdating = updating[activity.key];

          return (
            <div 
              key={activity.key} 
              className="p-4 bg-tertiary-bg rounded-lg border border-border-color hover:border-accent transition-colors"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <span className="text-2xl">{getActivityIcon(activity.key)}</span>
                  <div>
                    <h4 className="font-semibold text-primary">{activity.label}</h4>
                    <p className="text-secondary text-sm">{activity.description}</p>
                  </div>
                </div>
                {isUpdating && (
                  <div className="spinner w-4 h-4"></div>
                )}
              </div>

              <div className="flex items-center justify-between">
                <label className="form-checkbox">
                  <input
                    type="checkbox"
                    checked={pref.enabled}
                    onChange={(e) => handleToggle(activity.key, 'enabled', e.target.checked)}
                    disabled={isUpdating}
                  />
                  <span className="text-sm">Enable recommendations</span>
                </label>

                <label className="form-checkbox">
                  <input
                    type="checkbox"
                    checked={pref.notification_enabled}
                    onChange={(e) => handleToggle(activity.key, 'notification_enabled', e.target.checked)}
                    disabled={isUpdating || !pref.enabled}
                  />
                  <span className="text-sm">Get notifications</span>
                </label>
              </div>
            </div>
          );
        })}
      </div>

      <div className="card-footer">
        <div className="text-secondary text-sm">
          <span className="text-accent">💡 Tip:</span> Enable preferences to get personalized event recommendations
        </div>
      </div>
    </div>
  );
};

export default PreferencesPanel;

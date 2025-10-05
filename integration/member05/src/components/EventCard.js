import React, { useState } from 'react';
import { formatDate, getActivityIcon, getWeatherIcon } from '../utils/api';

const EventCard = ({ event, onSave, onUnsave }) => {
  const [saving, setSaving] = useState(false);
  
  const now = new Date();
  const eventDate = new Date(event.event_date);
  const isPast = eventDate < now;
  const isToday = eventDate.toDateString() === now.toDateString();
  const isSoon = eventDate <= new Date(now.getTime() + 24 * 60 * 60 * 1000);

  const handleToggleSave = async () => {
    setSaving(true);
    try {
      if (event.is_saved) {
        await onUnsave(event.id);
      } else {
        await onSave(event.id);
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className={`card transition-all duration-300 ${
      isPast 
        ? 'opacity-75' 
        : isToday 
        ? 'border-neon-green glow-pulse' 
        : isSoon 
        ? 'border-warning' 
        : ''
    }`}>
      {/* Event Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <span className="text-3xl">
            {getActivityIcon(event.activity_type)}
          </span>
          <div>
            <h3 className="font-bold text-primary text-lg leading-tight">
              {event.title}
              {isToday && (
                <span className="ml-2 px-2 py-1 bg-neon-green text-primary-bg text-xs rounded-full font-bold">
                  TODAY
                </span>
              )}
              {isSoon && !isToday && (
                <span className="ml-2 px-2 py-1 bg-warning text-primary-bg text-xs rounded-full font-bold">
                  SOON
                </span>
              )}
            </h3>
            <p className="text-secondary text-sm capitalize">
              {event.activity_type.replace('_', ' ')}
            </p>
          </div>
        </div>

        <button
          onClick={handleToggleSave}
          disabled={saving}
          className={`btn btn-small transition-all ${
            event.is_saved 
              ? 'btn-secondary text-neon-green' 
              : 'btn-primary'
          }`}
          title={event.is_saved ? 'Remove from favorites' : 'Add to favorites'}
        >
          {saving ? (
            <div className="spinner w-4 h-4"></div>
          ) : (
            <span className="text-lg">
              {event.is_saved ? '⭐' : '☆'}
            </span>
          )}
        </button>
      </div>

      {/* Event Description */}
      {event.description && (
        <p className="text-secondary text-sm mb-4 line-clamp-3">
          {event.description}
        </p>
      )}

      {/* Event Details */}
      <div className="space-y-3 mb-4">
        <div className="flex items-center space-x-2 text-sm">
          <span>📅</span>
          <span className={isPast ? 'text-muted line-through' : 'text-accent'}>
            {formatDate(event.event_date)}
          </span>
        </div>

        <div className="flex items-center space-x-2 text-sm">
          <span>📍</span>
          <span className="text-secondary">{event.location}</span>
        </div>

        {event.weather_condition && (
          <div className="flex items-center space-x-2 text-sm">
            <span>{getWeatherIcon(event.weather_condition)}</span>
            <span className="text-secondary">
              {event.weather_condition}
              {event.temperature && (
                <span className="ml-1 text-accent">
                  {event.temperature}°C
                </span>
              )}
            </span>
          </div>
        )}
      </div>

      {/* Event Status */}
      <div className="flex items-center justify-between pt-3 border-t border-border-color">
        <div className="flex items-center space-x-2 text-xs">
          {isPast ? (
            <span className="px-2 py-1 bg-muted text-primary-bg rounded-full">
              Past Event
            </span>
          ) : isToday ? (
            <span className="px-2 py-1 bg-neon-green text-primary-bg rounded-full font-bold">
              Happening Today!
            </span>
          ) : isSoon ? (
            <span className="px-2 py-1 bg-warning text-primary-bg rounded-full font-bold">
              Coming Soon
            </span>
          ) : (
            <span className="px-2 py-1 bg-accent text-primary-bg rounded-full">
              Upcoming
            </span>
          )}
        </div>

        <div className="text-xs text-muted">
          {event.created_by && (
            <span>Created by user</span>
          )}
        </div>
      </div>

      {/* Weather Alert */}
      {event.weather_condition && !isPast && (
        <div className="mt-3 p-2 bg-tertiary-bg rounded border border-accent">
          <div className="flex items-center space-x-2 text-xs">
            <span>🌤️</span>
            <span className="text-accent">
              Weather looks {event.weather_condition.toLowerCase()} for this event!
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default EventCard;

import React, { useState } from 'react';
import { formatDate, getActivityIcon, getWeatherIcon } from '../utils/api';

const SavedEvents = ({ events, onUnsave }) => {
  const [filter, setFilter] = useState('all');
  const [sortBy, setSortBy] = useState('date');

  const now = new Date();
  
  const filteredEvents = events.filter(event => {
    const eventDate = new Date(event.event_date);
    
    switch (filter) {
      case 'upcoming':
        return eventDate >= now;
      case 'past':
        return eventDate < now;
      default:
        return true;
    }
  });

  const sortedEvents = [...filteredEvents].sort((a, b) => {
    switch (sortBy) {
      case 'date':
        return new Date(a.event_date) - new Date(b.event_date);
      case 'title':
        return a.title.localeCompare(b.title);
      case 'activity':
        return a.activity_type.localeCompare(b.activity_type);
      default:
        return 0;
    }
  });

  const upcomingCount = events.filter(e => new Date(e.event_date) >= now).length;
  const pastCount = events.filter(e => new Date(e.event_date) < now).length;

  return (
    <div className="card">
      <div className="card-header">
        <h3 className="card-title">
          <span className="mr-2">⭐</span>
          Saved Events ({events.length})
        </h3>
        <p className="card-subtitle">
          Your favorite events and activities
        </p>
      </div>

      {/* Filters and Controls */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center space-x-2">
          <label className="text-sm font-medium text-secondary">Filter:</label>
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="form-input form-select w-auto"
          >
            <option value="all">All Events ({events.length})</option>
            <option value="upcoming">Upcoming ({upcomingCount})</option>
            <option value="past">Past ({pastCount})</option>
          </select>
        </div>

        <div className="flex items-center space-x-2">
          <label className="text-sm font-medium text-secondary">Sort by:</label>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="form-input form-select w-auto"
          >
            <option value="date">Date</option>
            <option value="title">Title</option>
            <option value="activity">Activity Type</option>
          </select>
        </div>
      </div>

      {/* Events List */}
      <div className="space-y-4">
        {sortedEvents.length === 0 ? (
          <div className="text-center py-12 text-secondary">
            <div className="text-6xl mb-4">🌟</div>
            <h4 className="text-xl font-semibold mb-2">No saved events</h4>
            <p className="mb-4">
              {filter === 'all' 
                ? "You haven't saved any events yet" 
                : `No ${filter} events found`}
            </p>
            <button 
              onClick={() => window.location.href = '/events'}
              className="btn btn-primary"
            >
              Discover Events
            </button>
          </div>
        ) : (
          sortedEvents.map((event) => {
            const eventDate = new Date(event.event_date);
            const isPast = eventDate < now;
            const isToday = eventDate.toDateString() === now.toDateString();
            const isSoon = eventDate <= new Date(now.getTime() + 24 * 60 * 60 * 1000);

            return (
              <div
                key={event.id}
                className={`p-4 rounded-lg border transition-all ${
                  isPast 
                    ? 'bg-tertiary-bg border-border-color opacity-75' 
                    : isToday 
                    ? 'bg-secondary-bg border-neon-green glow-pulse' 
                    : isSoon 
                    ? 'bg-secondary-bg border-warning' 
                    : 'bg-secondary-bg border-border-color hover:border-accent'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <span className="text-2xl">
                        {getActivityIcon(event.activity_type)}
                      </span>
                      <div>
                        <h4 className="font-semibold text-primary">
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
                        </h4>
                        <p className="text-secondary text-sm capitalize">
                          {event.activity_type.replace('_', ' ')}
                        </p>
                      </div>
                    </div>

                    {event.description && (
                      <p className="text-secondary text-sm mb-3 line-clamp-2">
                        {event.description}
                      </p>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                      <div className="flex items-center space-x-2">
                        <span>📅</span>
                        <span className={isPast ? 'text-muted' : 'text-accent'}>
                          {formatDate(event.event_date)}
                        </span>
                      </div>

                      <div className="flex items-center space-x-2">
                        <span>📍</span>
                        <span className="text-secondary">{event.location}</span>
                      </div>

                      {event.weather_condition && (
                        <div className="flex items-center space-x-2">
                          <span>{getWeatherIcon(event.weather_condition)}</span>
                          <span className="text-secondary">
                            {event.weather_condition}
                            {event.temperature && ` • ${event.temperature}°C`}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col space-y-2 ml-4">
                    <button
                      onClick={() => onUnsave(event.id)}
                      className="btn btn-small btn-danger"
                      title="Remove from favorites"
                    >
                      ❌
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {events.length > 0 && (
        <div className="card-footer">
          <div className="text-secondary text-sm">
            <span className="text-accent">💡 Tip:</span> Click ❌ to remove events from your favorites
          </div>
        </div>
      )}
    </div>
  );
};

export default SavedEvents;

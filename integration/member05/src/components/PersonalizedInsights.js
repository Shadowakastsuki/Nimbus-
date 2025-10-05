import React from 'react';

const PersonalizedInsights = ({ insights }) => {
  if (!insights || insights.length === 0) return null;

  const getInsightColor = (type) => {
    const colors = {
      activity: 'border-neon-green',
      reminder: 'border-accent',
      weather: 'border-warning',
      achievement: 'border-neon-pink'
    };
    return colors[type] || 'border-accent';
  };

  return (
    <div className="card">
      <div className="card-header">
        <h3 className="card-title">
          <span className="mr-2">🧠</span>
          Personalized Insights
        </h3>
        <p className="card-subtitle">
          AI-powered recommendations based on your activity
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {insights.map((insight, index) => (
          <div
            key={index}
            className={`p-4 bg-tertiary-bg rounded-lg border-2 ${getInsightColor(insight.type)} transition-all hover:scale-105`}
          >
            <div className="flex items-start space-x-3">
              <div className="text-2xl flex-shrink-0">
                {insight.icon}
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-primary mb-1">
                  {insight.title}
                </h4>
                <p className="text-secondary text-sm">
                  {insight.message}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="card-footer">
        <div className="text-secondary text-sm">
          <span className="text-accent">🤖 AI Tip:</span> These insights update based on your activity and preferences
        </div>
      </div>
    </div>
  );
};

export default PersonalizedInsights;

import React from 'react';

const ComfortGauge = ({ value, text, conditions }) => {
  // Convert value (0-100) to degrees (0-360) for the conic-gradient
  const gaugeValueDegrees = (value / 100) * 360;

  return (
    <div className="gauge-container">
      <div 
        className="gauge" 
        style={{ '--gauge-value': `${gaugeValueDegrees}deg` }}
      >
        <div className="gauge-title">Comfort Index</div>
        <div className="gauge-content">
          <div className="score">{value}</div>
          <div className="text">{text}</div>
          <div className="conditions">{conditions}</div>
        </div>
      </div>
    </div>
  );
};

export default ComfortGauge;
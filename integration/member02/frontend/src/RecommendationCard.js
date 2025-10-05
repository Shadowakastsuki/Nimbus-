import React from 'react';

const RecommendationCard = ({ icon, title, subtitle }) => {
  return (
    <div className="card">
      <div className="card-icon">{icon}</div>
      <div>
        <div className="card-title">{title}</div>
        <div className="card-subtitle">{subtitle}</div>
      </div>
    </div>
  );
};

export default RecommendationCard;
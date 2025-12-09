import React from 'react';

const NationalRankings = () => {
  // National rankings data
  const nationalStats = [
    { country: 'USA', champions: 12, medals: 45, athletes: 250, avgPoints: 87.5 },
    { country: 'Germany', champions: 8, medals: 38, athletes: 180, avgPoints: 89.2 },
    { country: 'China', champions: 6, medals: 32, athletes: 220, avgPoints: 85.8 },
    { country: 'India', champions: 4, medals: 25, athletes: 190, avgPoints: 83.4 },
    { country: 'Mongolia', champions: 3, medals: 20, athletes: 150, avgPoints: 86.1 },
    { country: 'Australia', champions: 2, medals: 18, athletes: 120, avgPoints: 84.7 },
    { country: 'UK', champions: 5, medals: 28, athletes: 160, avgPoints: 85.3 },
    { country: 'France', champions: 3, medals: 21, athletes: 140, avgPoints: 82.9 }
  ];

  return (
    <div className="statistics-subpage">
      <section className="section-container">
        <h3>NATIONAL RANKINGS</h3>
        
        <div className="rankings-filter">
          <select className="rankings-select">
            <option>All Countries</option>
            <option>Africa</option>
            <option>Asia</option>
            <option>Europe</option>
            <option>North America</option>
            <option>Oceania</option>
            <option>South America</option>
          </select>
          <select className="rankings-select">
            <option>By Champions</option>
            <option>By Medals</option>
            <option>By Athletes</option>
            <option>By Average Points</option>
          </select>
        </div>

        <div className="country-stats-grid">
          {nationalStats.map((stat, index) => (
            <div key={index} className="country-stats-card">
              <h4>{stat.country}</h4>
              <div className="stats-details">
                <div className="stat-item">
                  <span className="stat-number">{stat.champions}</span>
                  <span className="stat-label">World Champions</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">{stat.medals}</span>
                  <span className="stat-label">Total Medals</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">{stat.athletes}</span>
                  <span className="stat-label">Registered Athletes</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">{stat.avgPoints}</span>
                  <span className="stat-label">Avg. Points</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default NationalRankings;
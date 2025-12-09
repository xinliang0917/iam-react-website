import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';

const Statistics = () => {
  const location = useLocation();
  
  // Subnavigation items
  const subNavItems = [
    { name: 'World Rankings', path: 'world-rankings' },
    { name: 'National Rankings', path: 'national-rankings' },
    { name: 'Records', path: 'records' },
    { name: 'Competitors', path: 'competitors' },
    { name: 'Competitions', path: 'competitions' },
    { name: 'Score Calculator', path: 'score-calculator' }
  ];

  return (
    <div className="page-container">
      {/* Page banner */}
      <section className="page-hero">
        <div className="hero-container">
          <div className="hero-content">
            <h2>STATISTICS</h2>
          </div>
        </div>
      </section>

      {/* Subnavigation */}
      <nav className="subnavbar">
        <div className="subnavbar-container">
          <div className="subnav-links">
            {subNavItems.map((item) => (
              <Link 
                key={item.path}
                to={item.path}
                className={`subnav-link ${location.pathname.includes(item.path) ? 'active' : ''}`}
              >
                {item.name.toUpperCase()}
              </Link>
            ))}
          </div>
        </div>
      </nav>

      {/* Subpage content */}
      <div className="statistics-content">
        <Outlet />
      </div>
    </div>
  );
};

export default Statistics;
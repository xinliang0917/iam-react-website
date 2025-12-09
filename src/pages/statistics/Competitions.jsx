import React from 'react';

const Competitions = () => {
  // Competition data
  const competitions = [
    { id: 1, name: '2025 IAM World Memory Championship', location: 'Mumbai, India', date: '7-9 November 2025', participants: 350, type: 'World Championship' },
    { id: 2, name: '2025 European Memory Championship', location: 'Berlin, Germany', date: '15-17 August 2025', participants: 280, type: 'Continental' },
    { id: 3, name: '2025 Asian Memory Championship', location: 'Shanghai, China', date: '20-22 June 2025', participants: 320, type: 'Continental' },
    { id: 4, name: '2025 USA Memory Championship', location: 'New York, USA', date: '12-13 April 2025', participants: 180, type: 'National' },
    { id: 5, name: '2024 IAM World Memory Championship', location: 'London, UK', date: '10-12 November 2024', participants: 380, type: 'World Championship' },
    { id: 6, name: '2024 German Memory Championship', location: 'Hamburg, Germany', date: '25-26 May 2024', participants: 150, type: 'National' },
    { id: 7, name: '2024 Indian Memory Championship', location: 'New Delhi, India', date: '18-19 March 2024', participants: 220, type: 'National' },
    { id: 8, name: '2024 Australian Memory Championship', location: 'Sydney, Australia', date: '5-6 July 2024', participants: 120, type: 'National' }
  ];

  return (
    <div className="statistics-subpage">
      <section className="section-container">
        <h3>COMPETITIONS</h3>
        
        <div className="rankings-filter">
          <select className="rankings-select">
            <option>All Competitions</option>
            <option>World Championship</option>
            <option>Continental</option>
            <option>National</option>
            <option>Regional</option>
          </select>
          <select className="rankings-select">
            <option>All Years</option>
            <option>2025</option>
            <option>2024</option>
            <option>2023</option>
            <option>2022</option>
          </select>
          <select className="rankings-select">
            <option>All Locations</option>
            <option>Africa</option>
            <option>Asia</option>
            <option>Europe</option>
            <option>North America</option>
            <option>Oceania</option>
            <option>South America</option>
          </select>
        </div>

        <div className="events-grid">
          {competitions.map((competition) => (
            <div key={competition.id} className="event-card">
              <div className="event-type" style={{ color: '#22bbdd', fontWeight: 'bold', marginBottom: '0.5rem' }}>
                {competition.type}
              </div>
              <div className="event-title" style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>
                {competition.name}
              </div>
              <div className="event-date" style={{ marginBottom: '0.5rem' }}>{competition.date}</div>
              <div className="event-location">{competition.location}</div>
              <div style={{ marginTop: '1rem', color: '#666', fontSize: '0.9rem' }}>
                {competition.participants} participants
              </div>
              <button className="info-button" style={{ marginTop: '1rem', padding: '0.5rem 1rem', fontSize: '0.9rem' }}>
                Results
              </button>
            </div>
          ))}
        </div>

        <div className="pagination-section">
          <div className="pagination">
            <button className="info-button">Previous Page</button>
            <span className="page-numbers">
              <button className="page-number active">1</button>
              <button className="page-number">2</button>
              <button className="page-number">3</button>
              <button className="page-number">4</button>
              <button className="page-number">5</button>
            </span>
            <button className="info-button">Next Page</button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Competitions;
import React from 'react';

const Championships = () => {
  // World Memory Championship history data
  const championshipHistory = [
    {
      year: 2025,
      location: 'Mumbai, India',
      dates: '7-9 November',
      winner: 'TBD'
    },
    {
      year: 2024,
      location: 'New York, USA',
      dates: '10-12 October',
      winner: 'Alex Mullen'
    },
    {
      year: 2023,
      location: 'London, UK',
      dates: '15-17 September',
      winner: 'Alex Mullen'
    },
    {
      year: 2022,
      location: 'Singapore',
      dates: '5-7 August',
      winner: 'Munkhshur Narmandakh'
    }
  ];

  // Regional Championships data
  const regionalChampionships = [
    {
      id: 1,
      name: 'IAM European Championship',
      date: '20-22 June 2025',
      location: 'Paris, France'
    },
    {
      id: 2,
      name: 'IAM Asian Championship',
      date: '15-17 August 2025',
      location: 'Tokyo, Japan'
    },
    {
      id: 3,
      name: 'IAM American Championship',
      date: '10-12 October 2025',
      location: 'Los Angeles, USA'
    }
  ];

  return (
    <div className="page-container">
      {/* Page banner */}
      <section className="page-hero">
        <div className="hero-container">
          <div className="hero-content">
            <h2>CHAMPIONSHIPS</h2>
          </div>
        </div>
      </section>

      {/* World Memory Championship information */}
      <section className="championships-section">
        <div className="section-container">
          <h3>WORLD MEMORY CHAMPIONSHIP</h3>
          <div className="championship-info">
            <h4>2025 IAM World Memory Championship</h4>
            <p>The 2025 IAM World Memory Championship will take place in Mumbai, India from 7-9 November 2025.</p>
            <p>This prestigious event brings together the world's top memory athletes to compete in 10 challenging disciplines.</p>
            <button className="info-button">Apply Now!</button>
          </div>
        </div>
      </section>

      {/* Championship history */}
      <section className="history-section">
        <div className="section-container">
          <h3>CHAMPIONSHIP HISTORY</h3>
          <div className="history-grid">
            {championshipHistory.map((championship) => (
              <div key={championship.year} className="history-card">
                <div className="history-year">{championship.year}</div>
                <div className="history-details">
                  <p><strong>Location:</strong> {championship.location}</p>
                  <p><strong>Dates:</strong> {championship.dates}</p>
                  <p><strong>Winner:</strong> {championship.winner}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Regional Championships */}
      <section className="regional-section">
        <div className="section-container">
          <h3>REGIONAL CHAMPIONSHIPS</h3>
          <div className="regional-grid">
            {regionalChampionships.map((championship) => (
              <div key={championship.id} className="event-card">
                <div className="event-date">{championship.date}</div>
                <div className="event-title">{championship.name}</div>
                <div className="event-location">{championship.location}</div>
                <button className="info-button">More Info</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Competition rules */}
      <section className="rules-section">
        <div className="section-container">
          <h3>COMPETITION RULES</h3>
          <p>The IAM World Memory Championship consists of 10 disciplines:</p>
          <ul className="rules-list">
            <li>1. One Hour Numbers</li>
            <li>2. 5 Minute Numbers</li>
            <li>3. 10 Minute Cards</li>
            <li>4. 5 Minute Binary</li>
            <li>5. Speed Cards</li>
            <li>6. One Hour Cards</li>
            <li>7. Random Words</li>
            <li>8. Names & Faces</li>
            <li>9. Historic Dates</li>
            <li>10. Spoken Numbers</li>
          </ul>
          <button className="info-button">View Complete Rules</button>
        </div>
      </section>
    </div>
  );
};

export default Championships;
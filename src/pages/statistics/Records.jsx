import React from 'react';

const Records = () => {
  // World records data
  const worldRecords = [
    { discipline: 'One Hour Numbers', record: '4,389', holder: 'Alex Mullen', country: 'USA', date: '2023' },
    { discipline: '5 Minute Numbers', record: '748', holder: 'Alex Mullen', country: 'USA', date: '2024' },
    { discipline: 'Speed Cards', record: '12.21 seconds', holder: 'Alex Mullen', country: 'USA', date: '2025' },
    { discipline: '5 Minute Binary', record: '3,705', holder: 'Johannes Mallow', country: 'Germany', date: '2023' },
    { discipline: 'Random Words', record: '349', holder: 'Munkhshur Narmandakh', country: 'Mongolia', date: '2024' },
    { discipline: '5 Minute Names & Faces', record: '255', holder: 'Simon Reinhard', country: 'Germany', date: '2023' },
    { discipline: 'Spoken Numbers', record: '104', holder: 'Boris Konrad', country: 'Germany', date: '2024' },
    { discipline: '30 Minute Cards', record: '37 decks', holder: 'Alex Mullen', country: 'USA', date: '2025' }
  ];

  return (
    <div className="statistics-subpage">
      <section className="section-container">
        <h3>WORLD RECORDS</h3>
        
        <div className="rankings-filter">
          <select className="rankings-select">
            <option>All Disciplines</option>
            <option>Numbers</option>
            <option>Cards</option>
            <option>Words</option>
            <option>Names & Faces</option>
            <option>Binary</option>
          </select>
          <select className="rankings-select">
            <option>All Years</option>
            <option>2025</option>
            <option>2024</option>
            <option>2023</option>
            <option>2022</option>
            <option>2021</option>
          </select>
        </div>

        <div className="records-grid">
          {worldRecords.map((record, index) => (
            <div key={index} className="record-card">
              <div className="record-discipline">{record.discipline}</div>
              <div className="record-value">{record.record}</div>
              <div className="record-holder">{record.holder}</div>
              <div className="record-country">{record.country} ({record.date})</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Records;
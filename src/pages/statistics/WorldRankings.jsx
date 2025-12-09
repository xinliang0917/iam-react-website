import React from 'react';

const WorldRankings = () => {
  // World rankings data
  const worldRankings = [
    { rank: 1, name: 'Alex Mullen', country: 'USA', title: 'Grandmaster of Memory', points: 14567 },
    { rank: 2, name: 'Munkhshur Narmandakh', country: 'Mongolia', title: 'International Master of Memory', points: 13890 },
    { rank: 3, name: 'Johannes Mallow', country: 'Germany', title: 'Grandmaster of Memory', points: 13456 },
    { rank: 4, name: 'Liam Pullen', country: 'Australia', title: 'International Master of Memory', points: 12987 },
    { rank: 5, name: 'Shivam Bansal', country: 'India', title: 'International Master of Memory', points: 12543 },
    { rank: 6, name: 'Simon Reinhard', country: 'Germany', title: 'Grandmaster of Memory', points: 12345 },
    { rank: 7, name: 'Wang Feng', country: 'China', title: 'Grandmaster of Memory', points: 12123 },
    { rank: 8, name: 'Boris Konrad', country: 'Germany', title: 'Grandmaster of Memory', points: 11987 },
    { rank: 9, name: 'Nelson Dellis', country: 'USA', title: 'Grandmaster of Memory', points: 11765 },
    { rank: 10, name: 'Joshua Foer', country: 'USA', title: 'Grandmaster of Memory', points: 11543 }
  ];

  return (
    <div className="statistics-subpage">
      <section className="section-container">
        <h3>WORLD RANKINGS</h3>
        
        <div className="rankings-filter">
          <select className="rankings-select">
            <option>All Athletes</option>
            <option>Grandmasters</option>
            <option>International Masters</option>
            <option>National Masters</option>
          </select>
          <select className="rankings-select">
            <option>All Countries</option>
            <option>USA</option>
            <option>Germany</option>
            <option>China</option>
            <option>India</option>
            <option>Mongolia</option>
            <option>Australia</option>
          </select>
        </div>

        <div className="rankings-table-container">
          <table className="rankings-table">
            <thead>
              <tr>
                <th>Rank</th>
                <th>Name</th>
                <th>Country</th>
                <th>Title</th>
                <th>Points</th>
              </tr>
            </thead>
            <tbody>
              {worldRankings.map((athlete) => (
                <tr key={athlete.rank}>
                  <td>{athlete.rank}</td>
                  <td>{athlete.name}</td>
                  <td>{athlete.country}</td>
                  <td>{athlete.title}</td>
                  <td>{athlete.points}</td>
                </tr>
              ))}
            </tbody>
          </table>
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

export default WorldRankings;
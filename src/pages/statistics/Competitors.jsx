import React from 'react';

const Competitors = () => {
  // Competitors data
  const competitors = [
    { id: 1, name: 'Alex Mullen', country: 'USA', title: 'Grandmaster of Memory', points: 14567, competitions: 42 },
    { id: 2, name: 'Munkhshur Narmandakh', country: 'Mongolia', title: 'International Master of Memory', points: 13890, competitions: 38 },
    { id: 3, name: 'Johannes Mallow', country: 'Germany', title: 'Grandmaster of Memory', points: 13456, competitions: 51 },
    { id: 4, name: 'Liam Pullen', country: 'Australia', title: 'International Master of Memory', points: 12987, competitions: 32 },
    { id: 5, name: 'Shivam Bansal', country: 'India', title: 'International Master of Memory', points: 12543, competitions: 29 },
    { id: 6, name: 'Simon Reinhard', country: 'Germany', title: 'Grandmaster of Memory', points: 12345, competitions: 60 },
    { id: 7, name: 'Wang Feng', country: 'China', title: 'Grandmaster of Memory', points: 12123, competitions: 45 },
    { id: 8, name: 'Boris Konrad', country: 'Germany', title: 'Grandmaster of Memory', points: 11987, competitions: 48 }
  ];

  return (
    <div className="statistics-subpage">
      <section className="section-container">
        <h3>COMPETITORS</h3>
        
        <div className="rankings-filter">
          <input type="text" placeholder="Search competitors..." className="newsletter-input" />
          <select className="rankings-select">
            <option>All Titles</option>
            <option>Grandmasters</option>
            <option>International Masters</option>
            <option>National Masters</option>
            <option>No Title</option>
          </select>
          <select className="rankings-select">
            <option>All Countries</option>
            <option>USA</option>
            <option>Germany</option>
            <option>China</option>
            <option>India</option>
            <option>Others</option>
          </select>
        </div>

        <div className="rankings-table-container">
          <table className="rankings-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Country</th>
                <th>Title</th>
                <th>Points</th>
                <th>Competitions</th>
                <th>Details</th>
              </tr>
            </thead>
            <tbody>
              {competitors.map((competitor) => (
                <tr key={competitor.id}>
                  <td>{competitor.name}</td>
                  <td>{competitor.country}</td>
                  <td>{competitor.title}</td>
                  <td>{competitor.points}</td>
                  <td>{competitor.competitions}</td>
                  <td><button className="info-button">View</button></td>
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

export default Competitors;
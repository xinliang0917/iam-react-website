import React, { useState, useEffect } from 'react';

const ScoreCalculator = () => {
  // Define basic data for all disciplines
  const initialDisciplines = [
    { id: 1, name: '5-minute Numbers', formula: 'digits/649*1000', value: '', points: 0, type: 'single' },
    { id: 2, name: '30-minute Binary', formula: 'digits/6171*1000', value: '', points: 0, type: 'single' },
    { id: 3, name: '5-minute Images', formula: 'images/679*1000', value: '', points: 0, type: 'single' },
    { id: 4, name: '5-minute Dates', formula: 'dates/142*1000', value: '', points: 0, type: 'single' },
    { id: 5, name: 'Hour Cards', formula: 'cards/1852*1000', value: '', points: 0, type: 'single' },
    { id: 6, name: 'Hour Numbers', formula: 'digits/3234*1000', value: '', points: 0, type: 'single' },
    { id: 7, name: '15-minute Names & Faces', formula: 'names/210*1000', value: '', points: 0, type: 'single' },
    { id: 8, name: '15-minute Words', formula: 'words/312*1000', value: '', points: 0, type: 'single' },
    { id: 9, name: 'Speed Cards', formula: 'Full deck: 6862/(Time^0.75)\nPartial deck: Cards/52*95.19', value: '', time: '', points: 0, type: 'speedcards' },
    { id: 10, name: 'Spoken Numbers', formula: '√(digits)*47.3', value: '', points: 0, type: 'single' }
  ];

  // State management
  const [disciplines, setDisciplines] = useState(initialDisciplines);
  const [totalPoints, setTotalPoints] = useState(0);

  // Calculate points for a single discipline
  const calculateDisciplinePoints = (discipline) => {
    let points = 0;
    const value = parseFloat(discipline.value) || 0;
    
    if (discipline.type === 'speedcards') {
      const time = parseFloat(discipline.time) || 0;
      if (time > 0) {
        points = 6862 / Math.pow(time, 0.75);
      }
    } else {
      switch (discipline.id) {
        case 1: // 5-minute Numbers
          points = (value / 649) * 1000;
          break;
        case 2: // 30-minute Binary
          points = (value / 6171) * 1000;
          break;
        case 3: // 5-minute Images
          points = (value / 679) * 1000;
          break;
        case 4: // 5-minute Dates
          points = (value / 142) * 1000;
          break;
        case 5: // Hour Cards
          points = (value / 1852) * 1000;
          break;
        case 6: // Hour Numbers
          points = (value / 3234) * 1000;
          break;
        case 7: // 15-minute Names & Faces
          points = (value / 210) * 1000;
          break;
        case 8: // 15-minute Words
          points = (value / 312) * 1000;
          break;
        case 10: // Spoken Numbers
          points = Math.sqrt(value) * 47.3;
          break;
        default:
          points = 0;
      }
    }
    
    return Math.max(0, parseFloat(points.toFixed(2)));
  };

  // Update value for a single discipline
  const updateDisciplineValue = (id, field, value) => {
    const updatedDisciplines = disciplines.map(discipline => {
      if (discipline.id === id) {
        const updated = { ...discipline, [field]: value };
        return { ...updated, points: calculateDisciplinePoints(updated) };
      }
      return discipline;
    });
    
    setDisciplines(updatedDisciplines);
  };

  // Calculate total points
  useEffect(() => {
    const total = disciplines.reduce((sum, discipline) => sum + discipline.points, 0);
    setTotalPoints(parseFloat(total.toFixed(2)));
  }, [disciplines]);

  return (
    <div className="statistics-subpage">
      <section className="section-container">
        <h3>WORLD CHAMPIONSHIP SCORE CALCULATOR</h3>
        
        <div className="score-calculator-container">
          <table className="score-calculator-table">
            <thead>
              <tr>
                <th>Discipline</th>
                <th>Calculation formula</th>
                <th>Raw score</th>
                <th>Championship points</th>
              </tr>
            </thead>
            <tbody>
              {disciplines.map((discipline) => (
                <tr key={discipline.id}>
                  <td className="discipline-name">
                    <a href="#" className="discipline-link">{discipline.name}</a>
                  </td>
                  <td className="formula">
                    {discipline.formula.split('\n').map((line, index) => (
                      <div key={index}>{line}</div>
                    ))}
                  </td>
                  <td className="raw-score">
                    {discipline.type === 'speedcards' ? (
                      <div className="speedcards-inputs">
                        <div>
                          Cards:<br />
                          <input 
                            type="number" 
                            value={discipline.value} 
                            onChange={(e) => updateDisciplineValue(discipline.id, 'value', e.target.value)} 
                            className="score-input" 
                            placeholder="0"
                          />
                        </div>
                        <div>
                          Time:<br />
                          <input 
                            type="number" 
                            value={discipline.time} 
                            onChange={(e) => updateDisciplineValue(discipline.id, 'time', e.target.value)} 
                            className="score-input" 
                            placeholder="0"
                            step="0.01"
                          />
                        </div>
                      </div>
                    ) : (
                      <input 
                        type="number" 
                        value={discipline.value} 
                        onChange={(e) => updateDisciplineValue(discipline.id, 'value', e.target.value)} 
                        className="score-input" 
                        placeholder="0"
                      />
                    )}
                  </td>
                  <td className="points">{discipline.points.toFixed(2)}</td>
                </tr>
              ))}
              <tr className="total-row">
                <td colSpan={3} className="total-label">Total Points:</td>
                <td className="total-points">{totalPoints.toFixed(2)}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

export default ScoreCalculator;
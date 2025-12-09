import React from 'react';

const Training = () => {
  return (
    <div className="page-container">
      {/* Page banner */}
      <section className="page-hero">
        <div className="hero-container">
          <div className="hero-content">
            <h2>TRAINING</h2>
          </div>
        </div>
      </section>

      {/* Training selection area */}
      <section className="training-section">
        <div className="section-container">
          <div className="training-container">
            <h3>Select a competition format</h3>
            <div className="dropdown-container">
              <select className="competition-dropdown">
                <option>Nebulous standard</option>
                <option>Other format 1</option>
                <option>Other format 2</option>
              </select>
            </div>

            <h3>Select a discipline</h3>
            <div className="dropdown-container">
              <select className="discipline-dropdown">
                <option>+minute Number's</option>
                <option>5-minute Numbers</option>
                <option>30-minute Numbers</option>
                <option>Spoken Numbers</option>
                <option>Binary Numbers</option>
                <option>Cards</option>
                <option>Names & Faces</option>
              </select>
            </div>

            <div className="training-options">
              <div className="training-option">
                <div className="training-image">
                  <img src="src\assets\analogueOption.png" alt="Analogue skin" />
                </div>
                <div className="training-label">Analogue skin</div>
              </div>
              <div className="training-option">
                <div className="training-image">
                  <img src="src\assets\digitalOption.png" alt="Digit skin" />
                </div>
                <div className="training-label">Digit skin</div>
              </div>
            </div>

            <div className="training-buttons">
              <button className="go-button">Go</button>
              <button className="resume-button">Resume previous attempt</button>
            </div>

            <div className="training-note">
              <p>Please note: To train you can resume memorization and recall at any point. This website makes use of local storage. If you leave this page open, a small amount of data relating to your memorization is stored in your browser.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Training;
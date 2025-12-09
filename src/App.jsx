import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import './App.css'
import iamLogo from './assets/iam-logo.png'
import Championships from './pages/Championships'
import News from './pages/News'
import Training from './pages/Training'
import Events from './pages/Events'
import Statistics from './pages/Statistics'
import WorldRankings from './pages/statistics/WorldRankings'
import NationalRankings from './pages/statistics/NationalRankings'
import Records from './pages/statistics/Records'
import Competitors from './pages/statistics/Competitors'
import Competitions from './pages/statistics/Competitions'
import ScoreCalculator from './pages/statistics/ScoreCalculator'

// Home page content component
const Home = () => {
  // Upcoming IAM events data
  const upcomingEvents = [
    {
      id: 1,
      date: '22-09-25 to 26-10-25',
      title: 'Upcoming IAM Event'
    },
    {
      id: 2,
      date: '07-11-25 to 09-11-25',
      title: '2025 IAM World Memory Championship',
      location: 'Mumbai, India'
    },
    {
      id: 3,
      date: '15-11-25 to 16-11-25',
      title: 'IAM Regional Competition'
    }
  ];

  return (
    <>
      {/* Main banner section - closer to official website design */}
      <section className="hero-section">
        <div className="hero-container">
          <div className="hero-content">
            <h2>The Home of Memory Sports</h2>
          </div>
        </div>
      </section>

      {/* Championships information */}
      <section className="championships" id="championships">
        <div className="section-container">
          <h3>CHAMPIONSHIPS</h3>
          <div className="championship-info">
            <h4>2025 IAM World Memory Championship</h4>
            <p>The 2025 IAM World Memory Championship will take place in Mumbai, India 7-9 November.</p>
            <p>For application for upcoming years, contact us at: info@iam-memory.org.</p>
            <Link to="/championships"><button className="info-button">More Info!</button></Link>
          </div>
        </div>
      </section>

      {/* Membership section */}
      <section className="membership" id="membership">
        <div className="section-container">
          <h3>MEMBERSHIP</h3>
          <Link to="/membership"><button className="membership-button">Become an IAM member!</button></Link>
        </div>
      </section>

      {/* Upcoming events */}
      <section className="events" id="events">
        <div className="section-container">
          <h3>Upcoming IAM events</h3>
          <div className="events-grid">
            {upcomingEvents.map((event) => (
              <div key={event.id} className="event-card">
                <div className="event-date">{event.date}</div>
                <div className="event-title">{event.title}</div>
                {event.location && <div className="event-location">{event.location}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics and partners */}
      <section className="footer-sections">
        <div className="section-container">
          <div className="stats-partner-container">
            <div className="stats-section" id="statistics">
              <h3>Statistics & World Rankings</h3>
            </div>
            <div className="partners-section">
              <h3>IAM Partners</h3>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

function App() {
  return (
    <Router>
      <div className="iam-app">
        {/* Navigation bar */}
        <nav className="navbar">
          <div className="navbar-container">
            <div className="logo">
            <img src={iamLogo} alt="IAM Logo" className="logo-image" />
          </div>
            <div className="nav-links">
              <Link to="/">HOME</Link>
              <Link to="/championships">CHAMPIONSHIPS</Link>
              <Link to="/news">NEWS</Link>
              <Link to="/training">TRAINING</Link>
              <Link to="/events">EVENTS</Link>
              <Link to="/statistics">STATISTICS</Link>
            </div>
          </div>
        </nav>
        
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/championships" element={<Championships />} />
          <Route path="/news" element={<News />} />
          <Route path="/training" element={<Training />} />
          <Route path="/events" element={<Events />} />
          <Route path="/statistics" element={<Statistics />}>
            <Route index element={<WorldRankings />} />
            <Route path="world-rankings" element={<WorldRankings />} />
            <Route path="national-rankings" element={<NationalRankings />} />
            <Route path="records" element={<Records />} />
            <Route path="competitors" element={<Competitors />} />
            <Route path="competitions" element={<Competitions />} />
            <Route path="score-calculator" element={<ScoreCalculator />} />
          </Route>
        </Routes>
        
        {/* Footer - shared across all pages */}
        <footer className="footer">
          <div className="footer-container">
            <p>&copy; International Association of Memory. All rights reserved.</p>
          </div>
        </footer>
      </div>
    </Router>
  )
}

export default App

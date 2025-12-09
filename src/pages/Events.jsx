import React from 'react';

const Events = () => {
  // Upcoming events data
  const upcomingEvents = [
    {
      id: 1,
      date: 'October 25-26, 2025',
      title: 'IAM Regional Workshop',
      location: 'Berlin, Germany',
      category: 'Workshop',
      description: 'A two-day workshop focused on memory techniques for beginners and intermediate practitioners.'
    },
    {
      id: 2,
      date: 'November 7-9, 2025',
      title: '2025 IAM World Memory Championship',
      location: 'Mumbai, India',
      category: 'Championship',
      description: 'The premier event in memory sports, featuring the world\'s top memory athletes competing in 10 disciplines.'
    },
    {
      id: 3,
      date: 'November 15-16, 2025',
      title: 'IAM Regional Competition',
      location: 'Sydney, Australia',
      category: 'Competition',
      description: 'Regional qualifying event for the World Memory Championship.'
    },
    {
      id: 4,
      date: 'December 10, 2025',
      title: 'Online Memory Challenge',
      location: 'Virtual Event',
      category: 'Online Event',
      description: 'Monthly online memory challenge open to all IAM members.'
    },
    {
      id: 5,
      date: 'January 15-17, 2026',
      title: 'IAM Winter Camp',
      location: 'Switzerland',
      category: 'Camp',
      description: 'Intensive three-day training camp with world champions and expert coaches.'
    },
    {
      id: 6,
      date: 'February 20-22, 2026',
      title: 'IAM Asian Championship',
      location: 'Tokyo, Japan',
      category: 'Championship',
      description: 'Regional championship for memory athletes from Asia-Pacific region.'
    }
  ];

  // Event categories
  const categories = ['All', 'Championship', 'Competition', 'Workshop', 'Camp', 'Online Event', 'Seminar'];

  return (
    <div className="page-container">
      {/* Page banner */}
      <section className="page-hero">
        <div className="hero-container">
          <div className="hero-content">
            <h2>EVENTS</h2>
          </div>
        </div>
      </section>

      {/* Event categories */}
      <section className="event-categories">
        <div className="section-container">
          <div className="categories-container">
            {categories.map((category) => (
              <button key={category} className={`category-button ${category === 'All' ? 'active' : ''}`}>
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Event view toggle */}
      <section className="view-tabs">
        <div className="section-container">
          <div className="view-buttons">
            <button className="view-button active">List View</button>
            <button className="view-button">Calendar View</button>
            <button className="view-button">Map View</button>
          </div>
        </div>
      </section>

      {/* Upcoming events */}
      <section className="upcoming-events">
        <div className="section-container">
          <h3>UPCOMING EVENTS</h3>
          
          {/* Featured event */}
          <div className="featured-event">
            <div className="event-card featured">
              <div className="event-header">
                <div className="event-date-highlight">{upcomingEvents[1].date}</div>
                <div className="event-category">{upcomingEvents[1].category}</div>
              </div>
              <h4>{upcomingEvents[1].title}</h4>
              <div className="event-location-highlight">{upcomingEvents[1].location}</div>
              <p>{upcomingEvents[1].description}</p>
              <div className="event-actions">
                <button className="info-button">Register Now</button>
                <button className="info-button">View Details</button>
              </div>
            </div>
          </div>

          {/* Events list */}
          <div className="events-grid">
            {upcomingEvents.filter(event => event.id !== 1).map((event) => (
              <div key={event.id} className="event-card">
                <div className="event-date">{event.date}</div>
                <div className="event-category">{event.category}</div>
                <div className="event-title">{event.title}</div>
                <div className="event-location">{event.location}</div>
                <p className="event-description">{event.description}</p>
                <button className="info-button">Details</button>
              </div>
            ))}
          </div>

          {/* Load more */}
          <div className="load-more">
            <button className="membership-button">Load More Events</button>
          </div>
        </div>
      </section>

      {/* World Championship Countdown */}
      <section className="countdown-section">
        <div className="section-container">
          <h3>WORLD CHAMPIONSHIP COUNTDOWN</h3>
          <div className="countdown-container">
            <div className="countdown-item">
              <div className="countdown-number">180</div>
              <div className="countdown-label">DAYS</div>
            </div>
            <div className="countdown-item">
              <div className="countdown-number">12</div>
              <div className="countdown-label">HOURS</div>
            </div>
            <div className="countdown-item">
              <div className="countdown-number">34</div>
              <div className="countdown-label">MINUTES</div>
            </div>
            <div className="countdown-item">
              <div className="countdown-number">56</div>
              <div className="countdown-label">SECONDS</div>
            </div>
          </div>
          <button className="membership-button">Register Now</button>
        </div>
      </section>

      {/* Events map */}
      <section className="events-map">
        <div className="section-container">
          <h3>EVENTS NEAR YOU</h3>
          <div className="map-placeholder">
            <p>Interactive map showing upcoming IAM events around the world</p>
            <button className="info-button">View Map</button>
          </div>
        </div>
      </section>

      {/* Submit event */}
      <section className="submit-event">
        <div className="section-container">
          <h3>HOST AN IAM EVENT</h3>
          <p>Interested in organizing an IAM-sanctioned event in your region? Submit your event proposal.</p>
          <button className="membership-button">Submit Event Proposal</button>
        </div>
      </section>
    </div>
  );
};

export default Events;
import React from 'react';

const News = () => {
  // News data
  const newsArticles = [
    {
      id: 1,
      date: 'October 15, 2025',
      title: '2025 World Memory Championship Dates Announced',
      excerpt: 'The International Association of Memory is pleased to announce that the 2025 World Memory Championship will take place in Mumbai, India from November 7-9.',
      category: 'Announcement'
    },
    {
      id: 2,
      date: 'October 10, 2025',
      title: 'Alex Mullen Sets New World Record in Speed Cards',
      excerpt: 'Alex Mullen continues to push the boundaries of human memory, setting a new world record by memorizing a shuffled deck of cards in just 12.21 seconds.',
      category: 'Records'
    },
    {
      id: 3,
      date: 'October 5, 2025',
      title: 'IAM Launches New Online Training Platform',
      excerpt: 'The IAM is excited to launch its new comprehensive online training platform, offering interactive courses for memory enthusiasts of all levels.',
      category: 'Technology'
    },
    {
      id: 4,
      date: 'September 28, 2025',
      title: 'Regional Competitions Calendar Released for 2026',
      excerpt: 'The IAM has released the complete calendar of regional memory competitions for 2026, with events planned in over 30 countries.',
      category: 'Events'
    },
    {
      id: 5,
      date: 'September 20, 2025',
      title: 'New Research Shows Benefits of Memory Training',
      excerpt: 'Recent scientific studies confirm that regular memory training can improve cognitive function and may help prevent age-related memory decline.',
      category: 'Research'
    },
    {
      id: 6,
      date: 'September 15, 2025',
      title: 'IAM Announces Partnership with Educational Institutions',
      excerpt: 'The IAM is expanding its educational outreach through new partnerships with schools and universities worldwide to promote memory education.',
      category: 'Partnerships'
    }
  ];

  return (
    <div className="page-container">
      {/* Page banner */}
      <section className="page-hero">
        <div className="hero-container">
          <div className="hero-content">
            <h2>NEWS</h2>
          </div>
        </div>
      </section>

      {/* Latest news */}
      <section className="latest-news">
        <div className="section-container">
          <h3>LATEST NEWS & UPDATES</h3>
          
          {/* Featured news */}
          <div className="featured-news">
            <div className="news-card featured">
              <div className="news-category">{newsArticles[0].category}</div>
              <div className="news-date">{newsArticles[0].date}</div>
              <h4>{newsArticles[0].title}</h4>
              <p>{newsArticles[0].excerpt}</p>
              <button className="info-button">Read Full Article</button>
            </div>
          </div>

          {/* News list */}
          <div className="news-grid">
            {newsArticles.slice(1).map((article) => (
              <div key={article.id} className="news-card">
                <div className="news-category">{article.category}</div>
                <div className="news-date">{article.date}</div>
                <h4>{article.title}</h4>
                <p>{article.excerpt}</p>
                <button className="info-button">Read More</button>
              </div>
            ))}
          </div>

          {/* Pagination */}
          <div className="pagination">
            <button className="info-button">Previous Page</button>
            <span className="page-numbers">
              <button className="page-number active">1</button>
              <button className="page-number">2</button>
              <button className="page-number">3</button>
            </span>
            <button className="info-button">Next Page</button>
          </div>
        </div>
      </section>

      {/* News categories */}
      <section className="news-categories">
        <div className="section-container">
          <h3>NEWS CATEGORIES</h3>
          <div className="categories-container">
            <button className="category-button">Announcements</button>
            <button className="category-button">Competitions</button>
            <button className="category-button">Records</button>
            <button className="category-button">Training Tips</button>
            <button className="category-button">Research</button>
            <button className="category-button">Interviews</button>
            <button className="category-button">Partnerships</button>
          </div>
        </div>
      </section>

      {/* Subscribe to newsletter */}
      <section className="newsletter-section">
        <div className="section-container">
          <h3>SUBSCRIBE TO OUR NEWSLETTER</h3>
          <p>Stay updated with the latest news, events, and memory training tips by subscribing to our monthly newsletter.</p>
          <div className="newsletter-form">
            <input type="email" placeholder="Enter your email address" className="newsletter-input" />
            <button className="membership-button">Subscribe</button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default News;
import './AboutPage.css';

const AboutPage = () => {
  return (
    <div className="about-page">
      <h1>🚀 About Space Explorers</h1>
      <p className="intro">
        Space Explorers is an educational adventure designed for young astronauts aged 5-12. 
        Our mission is to make learning about space fun, interactive, and accessible for everyone!
      </p>
      
      <div className="mission-section">
        <h2>Our Mission</h2>
        <p>
          We believe every child has the potential to reach for the stars. Through engaging 
          lessons, interactive quizzes, and exciting space missions, we help kids discover 
          the wonders of our universe.
        </p>
      </div>
      
      <div className="features-grid">
        <div className="feature-card">
          <span className="icon">🪐</span>
          <h3>Planets</h3>
          <p>Explore all 8 planets in our solar system</p>
        </div>
        <div className="feature-card">
          <span className="icon">⭐</span>
          <h3>Stars</h3>
          <p>Learn about different types of stars</p>
        </div>
        <div className="feature-card">
          <span className="icon">🚀</span>
          <h3>Rockets</h3>
          <p>Understand how rockets work</p>
        </div>
        <div className="feature-card">
          <span className="icon">🌙</span>
          <h3>Moon</h3>
          <p>Discover Earth's natural satellite</p>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
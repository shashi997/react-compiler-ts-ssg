import './DashboardPage.css';

const DashboardPage = () => {
  const progress = {
    planets: 3,
    totalPlanets: 8,
    stars: 12,
    missions: 5
  };

  return (
    <div className="dashboard-page">
      <h1>🧑‍🚀 Your Space Dashboard</h1>
      
      <div className="stats-container">
        <div className="stat-card">
          <h3>🪐 Planets Discovered</h3>
          <p className="stat-number">{progress.planets} / {progress.totalPlanets}</p>
          <div className="progress-bar">
            <div 
              className="progress-fill" 
              style={{ width: `${(progress.planets / progress.totalPlanets) * 100}%` }}
            ></div>
          </div>
        </div>
        
        <div className="stat-card">
          <h3>⭐ Stars Collected</h3>
          <p className="stat-number">{progress.stars}</p>
          <p className="stat-label">Keep learning to earn more!</p>
        </div>
        
        <div className="stat-card">
          <h3>🚀 Missions Completed</h3>
          <p className="stat-number">{progress.missions}</p>
          <p className="stat-label">Great work, astronaut!</p>
        </div>
      </div>
      
      <div className="lessons-section">
        <h2>📚 Your Learning Path</h2>
        <div className="lesson-list">
          <div className="lesson-item completed">
            <span className="lesson-icon">✅</span>
            <span>Introduction to Space</span>
          </div>
          <div className="lesson-item completed">
            <span className="lesson-icon">✅</span>
            <span>Our Solar System</span>
          </div>
          <div className="lesson-item active">
            <span className="lesson-icon">🔄</span>
            <span>The Sun and Stars</span>
          </div>
          <div className="lesson-item locked">
            <span className="lesson-icon">🔒</span>
            <span>Rockets and Spacecraft</span>
          </div>
          <div className="lesson-item locked">
            <span className="lesson-icon">🔒</span>
            <span>The Moon and Phases</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
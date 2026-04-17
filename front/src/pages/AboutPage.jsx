import Header from '../components/common/Header';
import Footer from '../components/common/Footer';
import './AboutPage.css';

const AboutPage = () => {
  return (
    <div className="about-page">
      <Header />
      <main className="about-main">
        <div className="about-content">
          <h1>About Salary Predictor</h1>
          <p>
            This application uses a <strong>Linear Regression model</strong> trained on 
            employee data to predict salaries based on features like age, experience, 
            department, education, and performance.
          </p>
          <div className="text-5xl font-black mb-8 bg-gradient-to-r from-yellow-400 via-orange-400 to-red-400 bg-clip-text text-transparent drop-shadow-2xl">
            Made by Pascal Twizeyimana
          </div>
          <div className="features-grid">
            <div className="feature">
              <span className="feature-icon">📊</span>
              <h3>Feature Engineering</h3>
              <p>Age/Experience ratio, tenure calculation</p>
            </div>
            <div className="feature">
              <span className="feature-icon">🧠</span>
              <h3>ML Model</h3>
              <p>Scikit-learn Linear Regression</p>
            </div>
            <div className="feature">
              <span className="feature-icon">⚡</span>
              <h3>Real-time API</h3>
              <p>Flask backend at localhost:5000</p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default AboutPage;


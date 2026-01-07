import { Link } from 'react-router-dom';
import './HomePage.css';

const HomePage = () => {
  return (
    <div className="home-page">
      <div className="home-card">
        <h1>Home</h1>
        <p>This is a placeholder page.</p>
        <Link className="home-link" to="/login">
          Go back to login
        </Link>
      </div>
    </div>
  );
};

export default HomePage;

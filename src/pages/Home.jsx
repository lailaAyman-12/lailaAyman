import { Link } from 'react-router-dom';
import './Pages.css';
import sampleImage from '../assets/home-image.jpeg';

const Home = () => (
  <div className="page center">
    <h2>Home Page</h2>
    <p>This Website displays users information</p>
    <Link className="btn" to="/users">User Page</Link>
    <img src={sampleImage} alt="Home" className="home-image" />
  </div>
);

export default Home;

import { Link } from 'react-router-dom';
import './Header.css';

const Header = () => (
  <header className="header">
    <h1 className="logo">Laila Ayman</h1>
    <nav className="nav">
      <Link to="/">Home</Link>
      <Link to="/users">Users</Link>
      <Link to="/contact">Contact</Link>
    </nav>
  </header>
);

export default Header;

import { Link } from 'react-router-dom';
import './UserCard.css';

const UserCard = ({ user }) => (
  <div className="user-card">
    <img src={`https://robohash.org/${user.id}?set=set5`} alt={user.firstName} />
    <h3>{user.firstName} {user.lastName}</h3>
    <Link to={`/user/${user.id}`}>Info</Link>
  </div>
);

export default UserCard;

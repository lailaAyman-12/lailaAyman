import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import './Pages.css';

const UserDetail = () => {
  const { id } = useParams();
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetch(`https://dummyjson.com/users/${id}`)
      .then(res => res.json())
      .then(data => setUser(data));
  }, [id]);

  if (!user) return <div className="page center">Loading...</div>;

  return (
    <div className="page center">
      <img src={`https://robohash.org/${user.id}?set=set5`} alt={user.firstName} />
      <h2>{user.firstName} {user.lastName}</h2>
      <p>Email: {user.email}</p>
      <p>Phone: {user.phone}</p>
      <p>Age: {user.age}</p>
      <p>City: {user.address.city}</p>
    </div>
  );
};

export default UserDetail;

import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(response => response.json())
      .then(data => {
        setUsers(data);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error fetching users:', error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div className="text-center mt-10">Loading users...</div>;
  }

  return (
    <div className="max-w-2xl mx-auto p-4 bg-white rounded shadow-md mt-8">
      <h1 className="text-2xl font-bold mb-4 text-indigo-600">Users List</h1>
      <ul className="space-y-3">
        {users.map(user => (
          <li key={user.id} className="hover:bg-indigo-50 p-3 rounded transition duration-200">
            <Link to={`/users/${user.id}`} className="text-blue-600 hover:underline">
              {user.name} ({user.email})
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Users;

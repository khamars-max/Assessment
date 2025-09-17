import { useState, useEffect } from 'react';

export default function Data() {
  const [users, setUsers] = useState([]);
  useEffect(() => {
    fetch('/api/users').then(r => r.json()).then(setUsers);
  }, []);

  return (
    <div style={{ maxWidth: 900, margin: "40px auto", border: '1px solid #ddd', padding: 24, borderRadius: 12 }}>
      <h2>User Data Table</h2>
      <table border="1" cellPadding={6} style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th>Email</th>
            <th>About Me</th>
            <th>Birthdate</th>
            <th>Street</th><th>City</th><th>State</th><th>ZIP</th>
          </tr>
        </thead>
        <tbody>
          {users.map(u => (
            <tr key={u._id}>
              <td>{u.email}</td>
              <td>{u.aboutMe}</td>
              <td>{u.birthdate ? u.birthdate.substring(0,10) : ''}</td>
              <td>{u.address?.street}</td>
              <td>{u.address?.city}</td>
              <td>{u.address?.state}</td>
              <td>{u.address?.zip}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

import { useState, useEffect } from "react";
import type { User } from "../lib/types"; 

export default function DataTable() {
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    fetch("/api/users")
      .then((res) => res.json())
      .then((data) => setUsers(data));
  }, []);

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-xl font-bold mb-4">User Data</h1>

      <table className="w-full border-collapse border">
        <thead>
          <tr className="bg-gray-100">
            <th className="border p-2">Email</th>
            <th className="border p-2">About&nbsp;Me</th>
            <th className="border p-2">Address</th>
            <th className="border p-2">Birth&nbsp;date</th>
          </tr>
        </thead>

        <tbody>
          {users.map(u => (
            <tr key={u._id}>
              <td className="border p-2">{u.email}</td>
              <td className="border p-2">{u.aboutMe ?? '-'}</td>
              <td className="border p-2">
                {u.address
                  ? `${u.address.street ?? ''}, ${u.address.city ?? ''},
                     ${u.address.state ?? ''}, ${u.address.zip ?? ''}`
                  : '-'}
              </td>
              <td className="border p-2">
                {u.birthdate ? new Date(u.birthdate).toLocaleDateString() : '-'}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

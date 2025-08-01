export default function Leaderboard() {
  const data = [
    { name: "Nikhil Nair", code: "nikhil2025", donations: 4200 },
    { name: "Aryan Mishra", code: "aryan2025", donations: 3900 },
    { name: "Simran Patel", code: "simran2025", donations: 3100 },
  ];

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h2 className="text-3xl font-bold mb-4">🏆 Leaderboard</h2>
      <table className="w-full bg-white shadow rounded overflow-hidden">
        <thead className="bg-gray-200 text-left">
          <tr>
            <th className="p-3">#</th>
            <th className="p-3">Name</th>
            <th className="p-3">Code</th>
            <th className="p-3">Donations (₹)</th>
          </tr>
        </thead>
        <tbody>
          {data.map((user, idx) => (
            <tr key={idx} className="border-t">
              <td className="p-3">{idx + 1}</td>
              <td className="p-3">{user.name}</td>
              <td className="p-3 font-mono">{user.code}</td>
              <td className="p-3">{user.donations}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

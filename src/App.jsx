import { useState } from 'react';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Leaderboard from './pages/Leaderboard';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [view, setView] = useState("dashboard");

  if (!isLoggedIn) return <Login onLogin={() => setIsLoggedIn(true)} />;

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="flex justify-center gap-4 p-4">
        <button className="px-4 py-2 bg-blue-600 text-white rounded" onClick={() => setView("dashboard")}>Dashboard</button>
        <button className="px-4 py-2 bg-green-600 text-white rounded" onClick={() => setView("leaderboard")}>Leaderboard</button>
      </div>

      {view === "dashboard" && <Dashboard />}
      {view === "leaderboard" && <Leaderboard />}
    </div>
  );
}

export default App;

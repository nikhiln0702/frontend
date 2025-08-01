import { useEffect, useState } from 'react';
import { QRCodeCanvas } from "qrcode.react";



export default function Dashboard() {
  const [intern, setIntern] = useState(null);
  const [error, setError] = useState(null);
  const GOAL_AMOUNT = 5000;
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

  useEffect(() => {
    setError(null);
    fetch(`${API_URL}/intern`)
      .then((res) => {if (!res.ok) {
          // Handle HTTP errors like 404 or 500
          throw new Error('Network response was not ok');
        }
        return res.json();
      })
      .then((data) => setIntern(data))
      .catch((err) => {
        console.error("Failed to fetch intern data:", err);
        setError("Failed to load intern data. Please try again later.");
      });
  }, []);
  const LoadingScreen = () => (
  <div className="flex justify-center items-center min-h-screen">
    <div className="w-12 h-12 border-4 border-gray-200 border-t-blue-600 rounded-full animate-spin"></div>
  </div>
);

  if (error) return <p className="p-6 text-center text-red-500">Oops! Something went wrong fetching your data.</p>;

  if (!intern) return <LoadingScreen />;
  const percent = Math.min((intern.donationsRaised / GOAL_AMOUNT) * 100, 100);
  const referralLink = `https://myfundraise.org/ref/${intern.referralCode}`;

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h2 className="text-3xl font-bold mb-4">Welcome, {intern.name}!</h2>
      <p className="text-lg mb-2">Referral Code: <span className="font-mono">{intern.referralCode}</span></p>
      <p className="text-lg mb-6">Donations Raised: <strong>₹{intern.donationsRaised}</strong></p>

      <div className="bg-white rounded-lg p-4 shadow">
        <h3 className="text-xl font-semibold mb-2">🏆 Rewards</h3>
        <ul className="list-disc ml-6">
          <li>₹1000 – Digital Badge</li>
          <li>₹2500 – Gift Voucher</li>
          <li>₹4000 – Featured on Leaderboard</li>
        </ul>
      </div>
      <div className="text-center">
          <h4 className="font-semibold mb-2 text-gray-700">Your Referral QR Code</h4>
          <div className="inline-block p-2 border rounded-lg">
            <QRCodeCanvas value={referralLink} size={128} />
          </div>
          <p className="text-xs text-gray-500 mt-2">Share this for easy referrals!</p>
        </div>
    <div className="mt-6">
  <h4 className="mb-2">Donation Progress</h4>
  <div className="w-full bg-gray-200 rounded-full h-4">
    <div className="bg-blue-600 h-4 rounded-full" style={{ width: `${percent}%` }} />
  </div>
  <p className="text-sm mt-1">{percent.toFixed(0)}% of ₹{GOAL_AMOUNT} goal</p>
</div>
    </div>
    
  );
}

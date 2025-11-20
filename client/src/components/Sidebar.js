import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="w-64 h-screen bg-white shadow-lg p-5">
      <h2 className="text-2xl font-bold mb-6">Airbnb Admin</h2>

      <ul className="space-y-3">
        <li><Link to="/" className="block p-2 hover:bg-gray-100 rounded">Dashboard</Link></li>
        <li><Link to="/users" className="block p-2 hover:bg-gray-100 rounded">Users</Link></li>
        <li><Link to="/properties" className="block p-2 hover:bg-gray-100 rounded">Properties</Link></li>
        <li><Link to="/bookings" className="block p-2 hover:bg-gray-100 rounded">Bookings</Link></li>
        <li><Link to="/reviews" className="block p-2 hover:bg-gray-100 rounded">Reviews</Link></li>
        <li><Link to="/settings" className="block p-2 hover:bg-gray-100 rounded">Settings</Link></li>
      </ul>
    </div>
  );
}

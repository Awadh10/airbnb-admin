export default function Navbar() {
  return (
    <div className="w-full bg-white shadow px-6 py-4 flex justify-between">
      <h2 className="text-xl font-semibold">Admin Panel</h2>
      <button 
        onClick={() => {
          localStorage.removeItem("token");
          window.location.href = "/login";
        }}
        className="bg-red-500 text-white px-4 py-1 rounded"
      >
        Logout
      </button>
    </div>
  );
}

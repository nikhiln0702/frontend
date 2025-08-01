export default function Login({ onLogin }) {
  return (
    <div className="flex justify-center items-center h-screen">
      <div className="bg-white p-6 rounded shadow-md w-80">
        <h1 className="text-2xl font-bold mb-4 text-center">Intern Portal</h1>
        <input type="text" placeholder="Username" className="border w-full p-2 mb-4 rounded" />
        <input type="password" placeholder="Password" className="border w-full p-2 mb-4 rounded" />
        <button onClick={onLogin} className="bg-blue-600 text-white px-4 py-2 rounded w-full">
          Login
        </button>
      </div>
    </div>
  );
}

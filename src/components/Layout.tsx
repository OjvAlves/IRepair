import { Outlet, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export const Layout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-blue-600 text-white p-4 shadow-md">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <h1 className="text-2xl font-bold">iRepair</h1>
          <nav className="flex items-center gap-4">
            <Link to="/" className="hover:text-blue-200 transition-colors font-medium">Dashboard</Link>
            <Link to="/clients" className="hover:text-blue-200 transition-colors font-medium">Clients</Link>
            <Link to="/service-orders" className="hover:text-blue-200 transition-colors font-medium">Orders</Link>
            <span className="text-sm bg-blue-700 px-3 py-1 rounded-full ml-2">{user?.name}</span>
            <button
              onClick={handleLogout}
              className="text-sm bg-blue-800 hover:bg-blue-900 px-3 py-1 rounded-full transition-colors"
            >
              Sair
            </button>
          </nav>
        </div>
      </header>

      <main className="max-w-4xl mx-auto p-4 mt-6">
        <Outlet />
      </main>
    </div>
  );
};

import { Outlet, Link } from 'react-router-dom';

export const Layout = () => {
  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-blue-600 text-white p-4 shadow-md">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <h1 className="text-2xl font-bold">iRepair</h1>
          <nav className="flex gap-4">
            <Link to="/" className="hover:text-blue-200 transition-colors font-medium">Dashboard</Link>
            <Link to="/clients" className="hover:text-blue-200 transition-colors font-medium">Clients</Link>
            <Link to="/service-orders" className="hover:text-blue-200 transition-colors font-medium">Orders</Link>
          </nav>
        </div>
      </header>
      
      <main className="max-w-4xl mx-auto p-4 mt-6">
        <Outlet />
      </main>
    </div>
  );
};
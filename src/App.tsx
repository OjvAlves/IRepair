import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { PrivateRoute } from './components/PrivateRoute';
import { Layout } from './components/Layout';
import { Login } from './pages/Login';
import { Dashboard } from './pages/Dashboard';
import { Clients } from './pages/Clients';
import { ServiceOrders } from './pages/ServiceOrders';

export const App = () => {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Rota pública: precisa existir FORA do PrivateRoute, senão vira
              um loop (redireciona pra /login, que redireciona pra /login...) */}
          <Route path="/login" element={<Login />} />

          {/* Tudo dentro deste <Route> só renderiza se o PrivateRoute deixar
              passar (usuário autenticado). Caso contrário, vira <Navigate to="/login" />. */}
          <Route element={<PrivateRoute />}>
            <Route path="/" element={<Layout />}>
              <Route index element={<Dashboard />} />
              <Route path="clients" element={<Clients />} />
              <Route path="service-orders" element={<ServiceOrders />} />
            </Route>
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
};

export default App;

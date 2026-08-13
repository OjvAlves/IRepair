import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

// Este componente é um "porteiro": ele fica na frente de um grupo de rotas
// no App.tsx e decide se deixa passar (renderiza <Outlet /> = a rota filha)
// ou redireciona pra /login.
export const PrivateRoute = () => {
  const { isAuthenticated, isLoading } = useAuth();

  // Enquanto a checagem inicial de sessão (GET /auth/me) ainda não terminou,
  // não redirecionamos ainda — senão todo mundo que der F5 numa rota
  // protegida seria jogado pro /login por um instante, mesmo já estando logado.
  if (isLoading) {
    return <div className="text-center mt-10 text-gray-600 font-medium">Carregando...</div>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};

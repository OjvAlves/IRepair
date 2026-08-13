import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { api } from '../services/api';
import type { User } from '../types';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  // isLoading começa true: representa "ainda não sabemos se tem sessão ou não".
  // É importante pro PrivateRoute não redirecionar pra /login precipitadamente
  // enquanto essa checagem inicial ainda está em andamento.
  const [isLoading, setIsLoading] = useState(true);

  // Roda uma vez, quando o app carrega (ou quando a página é recarregada com F5).
  // Como o estado do React vive só na memória, ele é perdido a cada refresh —
  // então perguntamos pra API "quem sou eu?" usando o cookie que o navegador
  // ainda guarda. Se o cookie for válido, a sessão é restaurada sem precisar
  // logar de novo.
  useEffect(() => {
    const restoreSession = async () => {
      try {
        const response = await api.get('/auth/me');
        setUser(response.data);
      } catch (error) {
        // 401 é esperado aqui quando não há sessão — não é um erro real, só
        // significa "ninguém logado". Por isso não fazemos nada além de
        // deixar o user como null.
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };

    restoreSession();
  }, []);

  const login = async (email: string, password: string) => {
    // Deixamos o erro propagar (sem try/catch aqui) de propósito: é a tela
    // de Login quem decide como mostrar a mensagem de erro pro usuário.
    const response = await api.post('/auth/login', { email, password });
    setUser(response.data);
  };

  const logout = async () => {
    await api.post('/auth/logout');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// Hook de conveniência — assim os componentes fazem só
// `const { user, login } = useAuth()` em vez de importar useContext + AuthContext toda vez.
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth precisa ser usado dentro de um AuthProvider.');
  }
  return context;
};

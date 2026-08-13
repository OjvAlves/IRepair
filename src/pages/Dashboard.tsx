import { useEffect, useState } from 'react';
import { api } from '../services/api';
import type { ServiceOrder, Client } from '../types';

export const Dashboard = () => {
  const [orders, setOrders] = useState<ServiceOrder[]>([]);
  const [clients, setClients] = useState<Client[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchDashboardData = async () => {
    setIsLoading(true);
    try {
      // Agora que a API é nossa, as rotas são conhecidas e fixas — não
      // precisamos mais tentar vários nomes de endpoint até um funcionar.
      const [ordersRes, clientsRes] = await Promise.all([
        api.get('/service-orders'),
        api.get('/clients'),
      ]);
      setOrders(ordersRes.data);
      setClients(clientsRes.data);
    } catch (error) {
      console.error('Erro ao carregar dashboard:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  if (isLoading) {
    return <div className="text-center mt-10 text-gray-600 font-medium">Carregando dashboard...</div>;
  }

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Dashboard</h2>

      {orders.length === 0 ? (
        <p className="text-gray-500 text-center p-6 bg-white rounded border border-dashed border-gray-300">
          Nenhuma ordem de serviço registrada ainda.
        </p>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {orders.map(order => {
            const clientInfo = clients.find(c => c.id === order.clientId);
            const clientName = clientInfo ? clientInfo.name : 'Cliente Desconhecido';
            const isOpen = order.status === 'aberto';

            return (
              <div key={order.id} className="bg-white p-5 rounded-lg shadow-sm border border-gray-200 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start border-b border-gray-100 pb-3 mb-3">
                    <div>
                      <h3 className="font-bold text-lg text-gray-800">{clientName}</h3>
                      <p className="text-xs text-gray-400 font-mono mt-1">ID: {order.id}</p>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold tracking-wide uppercase ${
                        isOpen
                          ? 'bg-yellow-100 text-yellow-800 border border-yellow-200'
                          : 'bg-green-100 text-green-800 border border-green-200'
                      }`}
                    >
                      {order.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-2">
                    <p className="text-gray-700 text-sm">
                      <strong className="text-gray-900">Aparelho:</strong> {order.deviceModel}
                    </p>
                    <p className="text-gray-700 text-sm">
                      <strong className="text-gray-900">Defeito:</strong> {order.defect}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

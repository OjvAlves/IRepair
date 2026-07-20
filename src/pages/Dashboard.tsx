import { useEffect, useState } from 'react';
import { api } from '../services/api';
import type { ServiceOrder, Client } from '../types';

export const Dashboard = () => {
  const [orders, setOrders] = useState<ServiceOrder[]>([]);
  const [clients, setClients] = useState<Client[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchDashboardData = async () => {
    setIsLoading(true);
    let ordersRes: any = null;
    let clientsRes: any = null;

    // Lista de possíveis rotas para Ordens de Serviço
    const orderEndpoints = ['/service-orders', '/orders', '/service_orders', '/os', '/ordens', '/chamados'];
    for (const endpoint of orderEndpoints) {
      try {
        ordersRes = await api.get(endpoint);
        console.log(`✅ ROTA FUNCIONOU (Ordens): ${endpoint}`);
        console.log("🚀 DADOS BRUTOS DA API (Ordens):", ordersRes.data);
        break; // Se achou, para o loop
      } catch (err) {
        // Tenta a próxima rota
      }
    }

    // Lista de possíveis rotas para Clientes
    const clientEndpoints = ['/clients', '/client', '/users', '/usuarios'];
    for (const endpoint of clientEndpoints) {
      try {
        clientsRes = await api.get(endpoint);
        console.log(`✅ ROTA FUNCIONOU (Clientes): ${endpoint}`);
        console.log("🚀 DADOS BRUTOS DA API (Clientes):", clientsRes.data);
        break; // Se achou, para o loop
      } catch (err) {
        // Tenta a próxima rota
      }
    }

    try {
      const ordersData = ordersRes && ordersRes.data 
        ? (Array.isArray(ordersRes.data) ? ordersRes.data : ordersRes.data.data || ordersRes.data.orders || ordersRes.data.os || [])
        : [];

      const clientsData = clientsRes && clientsRes.data 
        ? (Array.isArray(clientsRes.data) ? clientsRes.data : clientsRes.data.data || clientsRes.data.clients || clientsRes.data.users || [])
        : [];

      console.log("📦 Array final de Ordens que vai pra tela:", ordersData);
      console.log("📦 Array final de Clientes que vai pra tela:", clientsData);

      setOrders(ordersData);
      setClients(clientsData);

      if (!ordersRes) {
        console.warn('Nenhuma rota de ordens de serviço funcionou.');
      }
    } catch (error: any) {
      console.error('Erro ao processar dados:', error);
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
          Nenhuma ordem de serviço registrada ou rotas da API ainda não identificadas. Verifique o console (F12).
        </p>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {orders.map(order => {
            const clientId = order.clientId || order.client_id || order.customerId;
            const clientInfo = clients.find(c => c.id === clientId);
            const clientName = clientInfo ? clientInfo.name : 'Cliente Desconhecido';
            
            const isOpen = order.status === 'aberto' || order.status === 'open';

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
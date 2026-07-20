import { useEffect, useState, type FormEvent } from 'react';
import { api } from '../services/api';
import type { ServiceOrder, Client } from '../types';

export const ServiceOrders = () => {
  const [orders, setOrders] = useState<ServiceOrder[]>([]);
  const [clients, setClients] = useState<Client[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const [clientId, setClientId] = useState('');
  const [deviceModel, setDeviceModel] = useState('');
  const [defect, setDefect] = useState('');

  const fetchData = async () => {
    setIsLoading(true);
    let ordersRes: any = null;
    let clientsRes: any = null;

    const orderEndpoints = ['/service-orders', '/orders', '/service_orders', '/os', '/ordens', '/chamados'];
    for (const endpoint of orderEndpoints) {
      try {
        ordersRes = await api.get(endpoint);
        break;
      } catch (err) {}
    }

    const clientEndpoints = ['/clients', '/client', '/users', '/usuarios'];
    for (const endpoint of clientEndpoints) {
      try {
        clientsRes = await api.get(endpoint);
        break;
      } catch (err) {}
    }

    try {
      const ordersData = ordersRes && ordersRes.data 
        ? (Array.isArray(ordersRes.data) ? ordersRes.data : ordersRes.data.data || ordersRes.data.orders || ordersRes.data.os || [])
        : [];
      const clientsData = clientsRes && clientsRes.data 
        ? (Array.isArray(clientsRes.data) ? clientsRes.data : clientsRes.data.data || clientsRes.data.clients || clientsRes.data.users || [])
        : [];

      setOrders(ordersData);
      setClients(clientsData);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleCreateOrder = async (e: FormEvent) => {
    e.preventDefault();
    const newOrder = { clientId, client_id: clientId, customerId: clientId, deviceModel, defect, status: 'aberto' };
    const orderEndpoints = ['/service-orders', '/orders', '/service_orders', '/os', '/ordens', '/chamados'];
    let success = false;
    for (const endpoint of orderEndpoints) {
      try {
        await api.post(endpoint, newOrder);
        success = true;
        break;
      } catch (err) {}
    }

    if (success) {
      setClientId('');
      setDeviceModel('');
      setDefect('');
      fetchData();
    } else {
      alert('Erro ao criar a Ordem de Serviço (rota não encontrada).');
    }
  };

  const handleDeleteOrder = async (id: string) => {
    const orderEndpoints = ['/service-orders', '/orders', '/service_orders', '/os', '/ordens', '/chamados'];
    for (const endpoint of orderEndpoints) {
      try {
        await api.delete(`${endpoint}/${id}`);
        break;
      } catch (err) {}
    }
    fetchData();
  };

  if (isLoading) {
    return <div className="text-center mt-10 text-gray-600 font-medium">Carregando ordens de serviço...</div>;
  }

  return (
    <div className="grid md:grid-cols-3 gap-6">
      <div className="md:col-span-1">
        <form onSubmit={handleCreateOrder} className="bg-white p-5 rounded-lg shadow-sm border border-gray-200">
          <h3 className="font-bold text-lg mb-4 text-gray-800">New Order</h3>
          
          <select 
            className="w-full mb-3 p-2 border border-gray-300 rounded text-black bg-white focus:ring-2 focus:ring-blue-500 outline-none" 
            value={clientId} 
            onChange={e => setClientId(e.target.value)} 
            required
          >
            <option value="" disabled>Select a client...</option>
            {clients.map(client => (
              <option key={client.id} value={client.id}>
                {client.name}
              </option>
            ))}
          </select>

          <input 
            className="w-full mb-3 p-2 border border-gray-300 rounded text-black focus:ring-2 focus:ring-blue-500 outline-none" 
            placeholder="Device Model" 
            value={deviceModel} 
            onChange={e => setDeviceModel(e.target.value)} 
            required 
          />
          
          <textarea 
            className="w-full mb-4 p-2 border border-gray-300 rounded text-black focus:ring-2 focus:ring-blue-500 outline-none resize-none h-24" 
            placeholder="Defect description" 
            value={defect} 
            onChange={e => setDefect(e.target.value)} 
            required 
          />
          
          <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium p-2 rounded transition-colors">
            Save Order
          </button>
        </form>
      </div>
      
      <div className="md:col-span-2 flex flex-col gap-3">
        {orders.length === 0 ? (
          <p className="text-gray-500 text-center p-4 bg-white rounded border border-dashed border-gray-300">
            Nenhuma ordem de serviço cadastrada ou rotas não identificadas.
          </p>
        ) : (
          orders.map(order => {
            const currentClientId = order.clientId || order.client_id || order.customerId;
            const clientInfo = clients.find(c => c.id === currentClientId);
            const clientName = clientInfo ? clientInfo.name : 'Unknown Client';
            const isAberto = order.status === 'aberto' || order.status === 'open';

            return (
              <div key={order.id} className="bg-white p-5 rounded-lg shadow-sm border border-gray-200">
                <div className="flex justify-between items-start border-b border-gray-100 pb-3 mb-3">
                  <div>
                    <h4 className="font-bold text-lg text-gray-800">{clientName}</h4>
                    <p className="text-sm text-gray-500 font-mono text-xs mt-1">OS ID: {order.id}</p>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <span 
                      className={`px-3 py-1 rounded-full text-xs font-bold tracking-wide uppercase ${
                        isAberto 
                          ? 'bg-yellow-100 text-yellow-800 border border-yellow-200' 
                          : 'bg-green-100 text-green-800 border border-green-200'
                      }`}
                    >
                      {order.status}
                    </span>
                    <button 
                      onClick={() => handleDeleteOrder(order.id)} 
                      className="text-red-500 text-xs font-medium hover:text-red-700 hover:underline"
                    >
                      Remove
                    </button>
                  </div>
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
            );
          })
        )}
      </div>
    </div>
  );
};
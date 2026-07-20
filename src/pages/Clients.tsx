import { useEffect, useState, type FormEvent } from 'react';
import { api } from '../services/api';
import type { Client } from '../types';

export const Clients = () => {
  const [clients, setClients] = useState<Client[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  const fetchClients = async () => {
    const clientEndpoints = ['/clients', '/client', '/users', '/usuarios'];
    let response: any = null;
    for (const endpoint of clientEndpoints) {
      try {
        response = await api.get(endpoint);
        break;
      } catch (err) {
        // Tenta a próxima rota
      }
    }
    try {
      const data = response && response.data 
        ? (Array.isArray(response.data) ? response.data : response.data.data || response.data.clients || response.data.users || [])
        : [];
      setClients(data);
    } catch (error) {
      console.error('Error fetching clients:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchClients();
  }, []);

  const handleCreateClient = async (e: FormEvent) => {
    e.preventDefault();
    const newClient = { name, email, phone };
    const clientEndpoints = ['/clients', '/client', '/users', '/usuarios'];
    let success = false;
    for (const endpoint of clientEndpoints) {
      try {
        await api.post(endpoint, newClient);
        success = true;
        break;
      } catch (err) {
        // Tenta a próxima rota
      }
    }
    if (success) {
      setName('');
      setEmail('');
      setPhone('');
      fetchClients();
    } else {
      alert('Erro ao criar um novo cliente (rota de cadastro não encontrada).');
    }
  };

  const handleDeleteClient = async (id: string) => {
    const clientEndpoints = ['/clients', '/client', '/users', '/usuarios'];
    for (const endpoint of clientEndpoints) {
      try {
        await api.delete(`${endpoint}/${id}`);
        break;
      } catch (err) {
        // Tenta a próxima rota
      }
    }
    fetchClients();
  };

  if (isLoading) {
    return <div className="text-center mt-10 text-gray-600 font-medium">Carregando clientes...</div>;
  }

  return (
    <div className="grid md:grid-cols-3 gap-6">
      <div className="md:col-span-1">
        <form onSubmit={handleCreateClient} className="bg-white p-5 rounded-lg shadow-sm border border-gray-200">
          <h3 className="font-bold text-lg mb-4 text-gray-800">New Client</h3>
          <input 
            className="w-full mb-3 p-2 border border-gray-300 rounded text-black focus:ring-2 focus:ring-blue-500 outline-none" 
            placeholder="Name" 
            value={name} 
            onChange={e => setName(e.target.value)} 
            required 
          />
          <input 
            className="w-full mb-3 p-2 border border-gray-300 rounded text-black focus:ring-2 focus:ring-blue-500 outline-none" 
            type="email" 
            placeholder="Email" 
            value={email} 
            onChange={e => setEmail(e.target.value)} 
            required 
          />
          <input 
            className="w-full mb-4 p-2 border border-gray-300 rounded text-black focus:ring-2 focus:ring-blue-500 outline-none" 
            placeholder="Phone" 
            value={phone} 
            onChange={e => setPhone(e.target.value)} 
            required 
          />
          <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium p-2 rounded transition-colors">
            Save Client
          </button>
        </form>
      </div>
      
      <div className="md:col-span-2 flex flex-col gap-3">
        {clients.length === 0 ? (
          <p className="text-gray-500 text-center p-4 bg-white rounded border border-dashed border-gray-300">
            Nenhum cliente cadastrado ainda ou rotas não identificadas.
          </p>
        ) : (
          clients.map(client => (
            <div key={client.id} className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 flex justify-between items-center">
              <div>
                <p className="font-bold text-gray-800 text-lg">{client.name}</p>
                <p className="text-sm text-gray-500">{client.email} • {client.phone}</p>
              </div>
              <button 
                onClick={() => handleDeleteClient(client.id)} 
                className="text-red-500 text-sm font-medium hover:text-red-700 hover:underline px-2 py-1"
              >
                Remove
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
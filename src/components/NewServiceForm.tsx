import { useState } from 'react';
import type { ServiceOrder } from '../types';

interface FormProps {
  onAddOrder: (order: ServiceOrder) => void;
}

export function NewServiceForm({ onAddOrder }: FormProps) {
  const [clientName, setClientName] = useState('');
  const [deviceModel, setDeviceModel] = useState('');
  const [defect, setDefect] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newOrder: ServiceOrder = {
      id: crypto.randomUUID(),
      clientName,
      deviceModel,
      defect,
      status: 'aberto',
    };
    onAddOrder(newOrder);
    setClientName('');
    setDeviceModel('');
    setDefect('');
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-4 rounded-lg shadow-md mb-6">
      <h3 className="font-bold text-lg mb-2">Nova OS</h3>
      <input className="w-full border p-2 mb-2 rounded" placeholder="Cliente" value={clientName} onChange={(e) => setClientName(e.target.value)} required />
      <input className="w-full border p-2 mb-2 rounded" placeholder="Aparelho" value={deviceModel} onChange={(e) => setDeviceModel(e.target.value)} required />
      <textarea className="w-full border p-2 mb-2 rounded" placeholder="Defeito" value={defect} onChange={(e) => setDefect(e.target.value)} required />
      <button type="submit" className="bg-blue-600 text-white w-full py-2 rounded font-bold">Salvar OS</button>
    </form>
  );
}
import { useState } from 'react';
import { Header } from './components/Header';
import { ServiceCard } from './components/ServiceCard';
import { NewServiceForm } from './components/NewServiceForm';
import type { ServiceOrder } from './types';

export default function App() {
  const [orders, setOrders] = useState<ServiceOrder[]>([]);

  function handleAddOrder(newOrder: ServiceOrder) {
    setOrders([...orders, newOrder]);
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <Header />
      <main className="max-w-4xl mx-auto p-4 grid md:grid-cols-3 gap-6 mt-6">
        <div className="md:col-span-1">
          <NewServiceForm onAddOrder={handleAddOrder} />
        </div>
        <div className="md:col-span-2">
          {orders.map(order => <ServiceCard key={order.id} order={order} />)}
        </div>
      </main>
    </div>
  );
}
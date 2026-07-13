
interface ServiceOrder {
  id?: string | number;
  clientName: string;
  deviceModel: string;
  defect: string;
  status: 'aberto' | 'finalizado' | string;
}

interface ServiceCardProps {
  order: ServiceOrder;
}

export function ServiceCard({ order }: ServiceCardProps) {
  // O Tailwind aplica Verde se for "aberto" ou Vermelho/Cinza se for "finalizado"
  const statusClasses = order.status === 'aberto' 
    ? 'bg-green-100 border-green-400 text-green-800' 
    : 'bg-gray-100 border-gray-400 text-gray-600';

  return (
    <div className={`border-l-4 p-4 rounded-md shadow-sm mb-4 bg-white ${statusClasses}`}>
      <div className="flex justify-between items-start">
        <h2 className="font-bold text-lg text-gray-800">{order.clientName}</h2>
        <span className="text-xs font-bold uppercase tracking-wider px-2 py-1 rounded border border-current opacity-80">
          {order.status}
        </span>
      </div>
      <p className="text-sm text-gray-700 mt-2"><strong>Aparelho:</strong> {order.deviceModel}</p>
      <p className="text-sm text-gray-700"><strong>Defeito:</strong> {order.defect}</p>
    </div>
  );
}
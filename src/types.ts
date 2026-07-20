export interface Client {
  id: string;
  name: string;
  email: string;
  phone: string;
}

export interface ServiceOrder {
  id: string;
  clientId?: string;
  client_id?: string;
  customerId?: string;
  deviceModel: string;
  defect: string;
  status: 'aberto' | 'open' | 'finalizado' | string;
}
export interface Client {
  id: string;
  name: string;
  email: string;
  phone: string;
}

export interface ServiceOrder {
  id: string;
  clientId: string;
  deviceModel: string;
  defect: string;
  status: 'aberto' | 'finalizado';
}

export interface User {
  id: string;
  name: string;
  email: string;
}

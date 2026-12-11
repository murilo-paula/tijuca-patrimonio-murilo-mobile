export type AssetStatus = 'available' | 'inUse' | 'inMaintenance' | 'discarded';

export type OrderStatus = 'open' | 'inProgress' | 'concluded' | 'cancelled';

export type Priority = 'low' | 'medium' | 'high';

export type Asset = {
  id: number;
  code: string;
  name: string;
  sector: string;
  location: string;
  status: AssetStatus;
  category: string;
  brand: string;
  model: string;
  serialNumber: string;
  purchaseDate: string;
  warrantyDate: string;
  lastMaintenance: string | null;
  nextMaintenance: string | null;
};

export type ServiceOrder = {
  id: number;
  code: string;
  title: string;
  assetId: number;
  assetName: string;
  location: string;
  date: string;
  status: OrderStatus;
  priority: Priority;
  responsible: string;
  description: string;
  dueDate: string | null;
};

export const assetStatusLabels: Record<AssetStatus, string> = {
  available: 'Disponível',
  inUse: 'Em uso',
  inMaintenance: 'Em manutenção',
  discarded: 'Descartado',
};

export const orderStatusLabels: Record<OrderStatus, string> = {
  open: 'Aberta',
  inProgress: 'Em andamento',
  concluded: 'Concluída',
  cancelled: 'Cancelada',
};

export const priorityLabels: Record<Priority, string> = {
  low: 'Baixa',
  medium: 'Média',
  high: 'Alta',
};

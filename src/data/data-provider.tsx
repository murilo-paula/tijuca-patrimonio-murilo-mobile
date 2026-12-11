import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import { demoAssets, demoOrders } from './demo';
import type { Asset, Priority, ServiceOrder, OrderStatus } from './types';
import { todayISO } from '@/lib/format';

export type NewOrderInput = {
  title: string;
  assetId: number;
  description: string;
  priority: Priority;
  responsible: string;
  dueDate: string | null;
};

type DataContextValue = {
  assets: Asset[];
  orders: ServiceOrder[];
  addOrder: (input: NewOrderInput) => ServiceOrder;
  updateOrderStatus: (id: number, status: OrderStatus) => void;
  getAsset: (id: number) => Asset | undefined;
  getHistory: (assetId: number) => ServiceOrder[];
};

const DataContext = createContext<DataContextValue | null>(null);

export function DataProvider({ children }: { children: ReactNode }) {
  const [orders, setOrders] = useState<ServiceOrder[]>(demoOrders);

  const getAsset = useCallback((id: number) => demoAssets.find((asset) => asset.id === id), []);

  const addOrder = useCallback(
    (input: NewOrderInput) => {
      const asset = demoAssets.find((item) => item.id === input.assetId);
      const nextId = orders.reduce((max, order) => Math.max(max, order.id), 0) + 1;

      const order: ServiceOrder = {
        id: nextId,
        code: `OS-${String(nextId).padStart(3, '0')}`,
        title: input.title.trim(),
        assetId: input.assetId,
        assetName: asset?.name ?? 'Ativo',
        location: asset ? `${asset.sector} · ${asset.location}` : '—',
        date: todayISO(),
        status: 'open',
        priority: input.priority,
        responsible: input.responsible.trim() || 'Não atribuído',
        description: input.description.trim(),
        dueDate: input.dueDate,
      };

      setOrders((current) => [order, ...current]);
      return order;
    },
    [orders],
  );

  const updateOrderStatus = useCallback((id: number, status: OrderStatus) => {
    setOrders((current) =>
      current.map((order) => (order.id === id ? { ...order, status } : order)),
    );
  }, []);

  const getHistory = useCallback(
    (assetId: number) => orders.filter((order) => order.assetId === assetId),
    [orders],
  );

  const value = useMemo<DataContextValue>(
    () => ({
      assets: demoAssets,
      orders,
      addOrder,
      updateOrderStatus,
      getAsset,
      getHistory,
    }),
    [orders, addOrder, updateOrderStatus, getAsset, getHistory],
  );

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export function useData() {
  const context = useContext(DataContext);

  if (!context) {
    throw new Error('useData deve ser usado dentro de <DataProvider>.');
  }

  return context;
}

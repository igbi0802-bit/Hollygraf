import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import type { CartItem, Order } from '@/types/catalog';
import { CONTACT } from '@/constants/site';
import { formatPrice } from '@/services/hollygrafApi';

type OrderInput = {
  items: CartItem[];
  total: number;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  customerCity?: string;
  comment?: string;
  dealerId?: string;
};

type OrderState = {
  orders: Order[];
  createOrder: (input: OrderInput) => Order;
  getOrdersForDealer: (dealerId: string) => Order[];
};

export const useOrderStore = create<OrderState>()(
  persist(
    (set, get) => ({
      orders: [],
      createOrder: (input) => {
        const order: Order = {
          id: `ord_${Date.now()}`,
          createdAt: new Date().toISOString(),
          status: 'pending',
          ...input,
        };
        set((state) => ({ orders: [order, ...state.orders] }));
        return order;
      },
      getOrdersForDealer: (dealerId) =>
        get().orders.filter((order) => order.dealerId === dealerId),
    }),
    {
      name: 'hollygraf-orders',
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);

export function buildOrderMessage(order: Order): string {
  const lines = [
    'Замовлення Hollygraf (мобільний додаток)',
    `ID: ${order.id}`,
    `Клієнт: ${order.customerName}`,
    `Телефон: ${order.customerPhone}`,
  ];

  if (order.customerEmail) lines.push(`Email: ${order.customerEmail}`);
  if (order.customerCity) lines.push(`Місто: ${order.customerCity}`);
  if (order.comment) lines.push(`Коментар: ${order.comment}`);

  lines.push('', 'Товари:');
  order.items.forEach((item) => {
    lines.push(
      `- ${item.name} x${item.quantity} = ${formatPrice(item.price.amount * item.quantity)}`,
    );
  });
  lines.push('', `Разом: ${formatPrice(order.total)}`);

  return lines.join('\n');
}

export function getOrderPhoneUrl(order: Order): string {
  return `tel:${CONTACT.phone}`;
}

export function getOrderSmsUrl(order: Order): string {
  const body = encodeURIComponent(buildOrderMessage(order));
  return `sms:${CONTACT.phone}?body=${body}`;
}

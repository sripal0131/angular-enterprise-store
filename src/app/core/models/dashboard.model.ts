import { Order } from './order.model';

export interface DashboardData {
  products: number;
  orders: number;
  customers: number;
  recentOrders: Order[];
}
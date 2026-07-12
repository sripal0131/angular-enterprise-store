export interface Order {
  id: string;
  customer: string;
  status: 'Delivered' | 'Processing' | 'Pending';
  amount: number;
}
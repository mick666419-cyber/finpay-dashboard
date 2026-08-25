export type Trend = "up" | "down";

export interface Stat {
  id: string;
  label: string;
  value: number;
  trend: Trend;
  change: number;
}

export const stats: Stat[] = [
  { id: "income", label: "Income", value: 8420, trend: "up", change: 12.5 },
  { id: "expenses", label: "Expenses", value: 3150, trend: "down", change: 3.2 },
  { id: "investments", label: "Investments", value: 12450, trend: "up", change: 8.1 },
  { id: "savings", label: "Savings", value: 6980, trend: "up", change: 5.4 },
];

export const spendingMonths = [
  "Mar", "Apr", "May", "Jun", "Jul", "Aug",
];
export const spendingData = [4200, 5100, 4800, 6300, 5600, 7100];

export const incomeExpense = {
  months: ["Mar", "Apr", "May", "Jun", "Jul", "Aug"],
  income: [7200, 8100, 7600, 8900, 8200, 8420],
  expense: [3100, 4500, 3800, 4200, 3900, 3150],
};

export interface Transaction {
  id: string;
  merchant: string;
  category: string;
  date: string;
  amount: number;
  status: "Completed" | "Pending";
}

export const transactions: Transaction[] = [
  { id: "t1", merchant: "Netflix", category: "Subscription", date: "Aug 24, 2026", amount: -15.99, status: "Completed" },
  { id: "t2", merchant: "Amazon", category: "Shopping", date: "Aug 23, 2026", amount: -128.45, status: "Completed" },
  { id: "t3", merchant: "Uber", category: "Transport", date: "Aug 22, 2026", amount: -24.80, status: "Pending" },
  { id: "t4", merchant: "Apple", category: "Electronics", date: "Aug 21, 2026", amount: -499.00, status: "Completed" },
  { id: "t5", merchant: "Salary", category: "Income", date: "Aug 20, 2026", amount: 8420.0, status: "Completed" },
  { id: "t6", merchant: "Coffee", category: "Food & Drink", date: "Aug 19, 2026", amount: -6.75, status: "Pending" },
];

export interface Crypto {
  id: string;
  symbol: string;
  name: string;
  price: number;
  change: number;
}

export const cryptoAssets: Crypto[] = [
  { id: "btc", symbol: "BTC", name: "Bitcoin", price: 43210.5, change: 2.4 },
  { id: "eth", symbol: "ETH", name: "Ethereum", price: 2450.2, change: -1.1 },
  { id: "sol", symbol: "SOL", name: "Solana", price: 142.8, change: 5.6 },
];

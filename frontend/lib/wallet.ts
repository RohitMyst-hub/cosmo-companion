export type WalletTransaction = {
  id: number;
  type: "topup" | "session";
  title: string;
  amount: number;
  createdAt: string;
};

const BALANCE_KEY = "cosmo_wallet_balance";
const TRANSACTIONS_KEY = "cosmo_wallet_transactions";

export function getWalletBalance() {
  if (typeof window === "undefined") {
    return 0;
  }

  const stored = localStorage.getItem(BALANCE_KEY);

  if (stored === null) {
    localStorage.setItem(BALANCE_KEY, "125");
    return 125;
  }

  return Number(stored);
}

export function setWalletBalance(balance: number) {
  localStorage.setItem(BALANCE_KEY, String(Math.max(0, balance)));
}

export function getWalletTransactions() {
  if (typeof window === "undefined") {
    return [];
  }

  return JSON.parse(
    localStorage.getItem(TRANSACTIONS_KEY) || "[]"
  ) as WalletTransaction[];
}

export function addWalletTransaction(
  transaction: Omit<WalletTransaction, "id" | "createdAt">
) {
  const transactions = getWalletTransactions();

  localStorage.setItem(
    TRANSACTIONS_KEY,
    JSON.stringify([
      {
        ...transaction,
        id: Date.now(),
        createdAt: new Date().toISOString(),
      },
      ...transactions,
    ])
  );
}

export function parsePrice(price: string) {
  const match = price.match(/\d+/);

  return match ? Number(match[0]) : 0;
}

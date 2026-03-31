export enum TransactionCategory {
  Food = "Food",
  Transport = "Transport",
  Shopping = "Shopping",
  Entertainment = "Entertainment",
  Bills = "Bills",
  Healthcare = "Healthcare",
  Education = "Education",
  Travel = "Travel",
  Income = "Income",
  Transfer = "Transfer",
  Other = "Other",
}

export enum AgentType {
  SpendingAnomaly = "spending_anomaly",
  BillWatcher = "bill_watcher",
  SubscriptionAudit = "subscription_audit",
  GoalPacer = "goal_pacer",
  CashflowForecast = "cashflow_forecast",
  CouplesSync = "couples_sync",
  RateWatcher = "rate_watcher",
  PortfolioWatcher = "portfolio_watcher",
}

export type AlertSeverity = "info" | "warning" | "urgent";

export type AccountOwnership = "his" | "hers" | "ours";

export type SpenderTag = "saver" | "balanced" | "spender" | "big_spender";

export interface DashboardData {
  household: {
    id: string;
    name: string;
  };
  accounts: {
    id: string;
    name: string;
    type: string;
    balance: number;
    ownership: AccountOwnership;
    institution: string;
  }[];
  totalBalance: number;
  monthlySpending: number;
  monthlyIncome: number;
  spendingByCategory: Record<TransactionCategory, number>;
  spendingByOwnership: Record<AccountOwnership, number>;
  recentTransactions: {
    id: string;
    date: string;
    merchantName: string;
    amount: number;
    category: TransactionCategory;
    ownership: AccountOwnership;
  }[];
  budgets: {
    category: TransactionCategory;
    limit: number;
    spent: number;
    remaining: number;
  }[];
  goals: {
    id: string;
    name: string;
    targetAmount: number;
    currentAmount: number;
    deadline: string;
    onTrack: boolean;
  }[];
  alerts: {
    id: string;
    agentType: AgentType;
    severity: AlertSeverity;
    title: string;
    message: string;
    createdAt: string;
    read: boolean;
  }[];
}

export interface MoneyDateSummary {
  householdId: string;
  period: string;
  totalIncome: number;
  totalSpending: number;
  savingsRate: number;
  topCategories: {
    category: TransactionCategory;
    amount: number;
    changeFromLastMonth: number;
  }[];
  goalProgress: {
    goalName: string;
    percentComplete: number;
    onTrack: boolean;
  }[];
  partnerComparison: {
    hisSpending: number;
    herSpending: number;
    sharedSpending: number;
    hisTopCategory: TransactionCategory;
    herTopCategory: TransactionCategory;
  };
  talkingPoints: string[];
  nextMonthForecast: {
    expectedIncome: number;
    expectedSpending: number;
    upcomingBills: { name: string; amount: number; dueDate: string }[];
  };
}

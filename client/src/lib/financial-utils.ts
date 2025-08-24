import { Account, CalendarEvent, Expense, PayPeriod } from "@shared/schema";
import { addDays, isAfter, isBefore } from "date-fns";

export interface QuickStats {
  currentBalance: number;
  upcomingExpenses: number;
  nextPaycheck: number;
  daysToPaycheck: number;
  netProjection: number;
  variableExpenseEstimate: number;
}

export function calculateQuickStats(
  accounts: Account[], 
  events: CalendarEvent[], 
  expenses: Expense[] = [], 
  payPeriods: PayPeriod[] = [],
  creditCardOffset: number = 0
): QuickStats {
  // Calculate current balance using user's specific formula:
  // Current Balance = Total Checking + Total Savings - Total Credit Card Expense (with offset)
  const checkingTotal = accounts
    .filter(account => account.type === "checking")
    .reduce((sum, account) => sum + parseFloat(account.balance), 0);
  
  const savingsTotal = accounts
    .filter(account => account.type === "savings")
    .reduce((sum, account) => sum + parseFloat(account.balance), 0);
  
  const creditCardTotal = accounts
    .filter(account => account.type === "credit_card")
    .reduce((sum, account) => sum + Math.abs(parseFloat(account.balance)), 0);
  
  const currentBalance = checkingTotal + savingsTotal - creditCardTotal - creditCardOffset;

  // Find next paycheck date to determine the window for upcoming expenses
  const nextPaycheckEvent = events
    .filter(event => {
      const eventDate = new Date(event.date);
      return event.category === "income" && isAfter(eventDate, new Date());
    })
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())[0];
  
  const nextPayPeriod = payPeriods
    .filter(period => isAfter(new Date(period.nextPayDate), new Date()))
    .sort((a, b) => new Date(a.nextPayDate).getTime() - new Date(b.nextPayDate).getTime())[0];
  
  const nextPayDate = nextPaycheckEvent 
    ? new Date(nextPaycheckEvent.date) 
    : nextPayPeriod 
    ? new Date(nextPayPeriod.nextPayDate)
    : addDays(new Date(), 14); // Default to 14 days if no pay period defined

  // Calculate upcoming expenses between today and next paycheck from CSV data
  const upcomingExpensesFromCSV = expenses
    .filter(expense => {
      const dueDate = new Date(expense.dueDate);
      return !expense.isPaid && 
             isAfter(dueDate, new Date()) && 
             isBefore(dueDate, nextPayDate);
    })
    .reduce((sum, expense) => sum + parseFloat(expense.amount), 0);
  
  // Also include calendar events marked as payments
  const upcomingExpensesFromCalendar = events
    .filter(event => {
      const eventDate = new Date(event.date);
      return event.category === "payment" && 
             isAfter(eventDate, new Date()) && 
             isBefore(eventDate, nextPayDate);
    })
    .reduce((sum, event) => sum + (event.amount ? parseFloat(event.amount) : 0), 0);
  
  const upcomingExpenses = upcomingExpensesFromCSV + upcomingExpensesFromCalendar;
  
  // Add variable expense estimates for the current period
  const variableExpenseEstimate = expenses
    .filter(expense => expense.source === 'estimated')
    .reduce((sum, expense) => sum + parseFloat(expense.amount), 0);

  // Next paycheck should reference uploaded doc (payPeriods or calendar events)
  const nextPaycheck = nextPaycheckEvent 
    ? parseFloat(nextPaycheckEvent.amount || "0") 
    : nextPayPeriod 
    ? parseFloat(nextPayPeriod.amount)
    : 4250; // Default if no data
  
  const daysToPaycheck = Math.ceil((nextPayDate.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));

  // Net Projection = Current balance - Upcoming expenses - Variable estimates (enhanced)
  const netProjection = currentBalance - upcomingExpenses - (variableExpenseEstimate / 4); // Quarter of monthly estimate

  return {
    currentBalance,
    upcomingExpenses,
    nextPaycheck,
    daysToPaycheck,
    netProjection,
    variableExpenseEstimate,
  };
}

export function calculatePayPeriods(frequency: string, startDate: Date, periods: number = 6): Date[] {
  const dates: Date[] = [];
  let currentDate = new Date(startDate);

  for (let i = 0; i < periods; i++) {
    dates.push(new Date(currentDate));
    
    switch (frequency) {
      case "weekly":
        currentDate = addDays(currentDate, 7);
        break;
      case "bi-weekly":
        currentDate = addDays(currentDate, 14);
        break;
      case "monthly":
        currentDate = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, currentDate.getDate());
        break;
    }
  }

  return dates;
}

export function categorizeTransaction(description: string): string {
  const description_lower = description.toLowerCase();
  
  if (description_lower.includes("grocery") || description_lower.includes("restaurant") || description_lower.includes("food")) {
    return "Food";
  }
  if (description_lower.includes("gas") || description_lower.includes("fuel") || description_lower.includes("transport")) {
    return "Transportation";
  }
  if (description_lower.includes("mortgage") || description_lower.includes("rent") || description_lower.includes("utility")) {
    return "Housing";
  }
  if (description_lower.includes("salary") || description_lower.includes("paycheck") || description_lower.includes("income")) {
    return "Income";
  }
  
  return "Other";
}

export function formatCurrency(amount: number | string): string {
  const num = typeof amount === "string" ? parseFloat(amount) : amount;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  }).format(num);
}

export function calculateProjection(
  currentBalance: number,
  monthlyIncome: number,
  monthlyExpenses: number,
  months: number
): number {
  const monthlyNet = monthlyIncome - monthlyExpenses;
  return currentBalance + (monthlyNet * months);
}

import { Account, CalendarEvent } from "@shared/schema";
import { addDays, isAfter, isBefore } from "date-fns";

export interface QuickStats {
  currentBalance: number;
  upcomingExpenses: number;
  nextPaycheck: number;
  daysToPaycheck: number;
  netProjection: number;
}

export function calculateQuickStats(accounts: Account[], events: CalendarEvent[]): QuickStats {
  // Calculate current balance (sum of all non-credit card accounts minus credit card debt)
  const currentBalance = accounts.reduce((sum, account) => {
    if (account.type === "credit_card") {
      return sum + parseFloat(account.balance); // Credit card balance is typically negative
    }
    return sum + parseFloat(account.balance);
  }, 0);

  // Calculate upcoming expenses (next 30 days)
  const thirtyDaysFromNow = addDays(new Date(), 30);
  const upcomingExpenses = events
    .filter(event => {
      const eventDate = new Date(event.date);
      return event.category === "payment" && 
             isAfter(eventDate, new Date()) && 
             isBefore(eventDate, thirtyDaysFromNow);
    })
    .reduce((sum, event) => sum + (event.amount ? parseFloat(event.amount) : 0), 0);

  // Find next paycheck
  const nextPaycheckEvent = events
    .filter(event => {
      const eventDate = new Date(event.date);
      return event.category === "income" && isAfter(eventDate, new Date());
    })
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())[0];

  const nextPaycheck = nextPaycheckEvent ? parseFloat(nextPaycheckEvent.amount || "0") : 4250; // Default paycheck
  const daysToPaycheck = nextPaycheckEvent 
    ? Math.ceil((new Date(nextPaycheckEvent.date).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))
    : 8; // Default 8 days

  // Calculate upcoming income (next 30 days)
  const upcomingIncome = events
    .filter(event => {
      const eventDate = new Date(event.date);
      return event.category === "income" && 
             isAfter(eventDate, new Date()) && 
             isBefore(eventDate, thirtyDaysFromNow);
    })
    .reduce((sum, event) => sum + (event.amount ? parseFloat(event.amount) : 0), 0);

  // Net projection = current balance + upcoming income - upcoming expenses
  const netProjection = currentBalance + upcomingIncome - upcomingExpenses;

  return {
    currentBalance,
    upcomingExpenses,
    nextPaycheck,
    daysToPaycheck,
    netProjection,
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

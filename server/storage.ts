import { type User, type InsertUser, type Account, type InsertAccount, type Transaction, type InsertTransaction, type CalendarEvent, type InsertCalendarEvent, type PayPeriod, type InsertPayPeriod, type Note, type InsertNote, type Expense, type InsertExpense, type IcloudConfig, type InsertIcloudConfig } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Accounts
  getAccountsByUserId(userId: string): Promise<Account[]>;
  getAccount(id: string): Promise<Account | undefined>;
  createAccount(account: InsertAccount): Promise<Account>;
  updateAccount(id: string, updates: Partial<Account>): Promise<Account | undefined>;
  deleteAccount(id: string): Promise<boolean>;

  // Transactions
  getTransactionsByAccountId(accountId: string): Promise<Transaction[]>;
  createTransaction(transaction: InsertTransaction): Promise<Transaction>;
  createBulkTransactions(transactions: InsertTransaction[]): Promise<Transaction[]>;

  // Calendar Events
  getCalendarEventsByUserId(userId: string): Promise<CalendarEvent[]>;
  createCalendarEvent(event: InsertCalendarEvent): Promise<CalendarEvent>;
  updateCalendarEvent(id: string, updates: Partial<CalendarEvent>): Promise<CalendarEvent | undefined>;
  deleteCalendarEvent(id: string): Promise<boolean>;

  // Pay Periods
  getPayPeriodsByUserId(userId: string): Promise<PayPeriod[]>;
  createPayPeriod(payPeriod: InsertPayPeriod): Promise<PayPeriod>;
  updatePayPeriod(id: string, updates: Partial<PayPeriod>): Promise<PayPeriod | undefined>;

  // Notes
  getNotesByUserId(userId: string): Promise<Note[]>;
  createNote(note: InsertNote): Promise<Note>;
  updateNote(id: string, updates: Partial<Note>): Promise<Note | undefined>;
  deleteNote(id: string): Promise<boolean>;

  // Expenses
  getExpensesByUserId(userId: string): Promise<Expense[]>;
  createExpense(expense: InsertExpense): Promise<Expense>;
  createBulkExpenses(expenses: InsertExpense[]): Promise<Expense[]>;
  updateExpense(id: string, updates: Partial<Expense>): Promise<Expense | undefined>;
  deleteExpense(id: string): Promise<boolean>;

  // iCloud Config
  getIcloudConfigByUserId(userId: string): Promise<IcloudConfig | undefined>;
  createIcloudConfig(config: InsertIcloudConfig): Promise<IcloudConfig>;
  updateIcloudConfig(id: string, updates: Partial<IcloudConfig>): Promise<IcloudConfig | undefined>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private accounts: Map<string, Account>;
  private transactions: Map<string, Transaction>;
  private calendarEvents: Map<string, CalendarEvent>;
  private payPeriods: Map<string, PayPeriod>;
  private notes: Map<string, Note>;
  private expenses: Map<string, Expense>;
  private icloudConfigs: Map<string, IcloudConfig>;

  constructor() {
    this.users = new Map();
    this.accounts = new Map();
    this.transactions = new Map();
    this.calendarEvents = new Map();
    this.payPeriods = new Map();
    this.notes = new Map();
    this.expenses = new Map();
    this.icloudConfigs = new Map();
    
    // Add sample data for demonstration
    this.initializeSampleData();
  }
  
  private initializeSampleData() {
    const mockUserId = "mock-user-id";
    
    // Sample accounts
    const sampleAccounts = [
      {
        id: "account-1",
        userId: mockUserId,
        name: "Main Checking",
        type: "checking",
        accountNumber: "1234567890",
        balance: "8450.75",
        icon: "fas fa-university",
        color: "#3b82f6",
        createdAt: new Date()
      },
      {
        id: "account-2",
        userId: mockUserId,
        name: "Emergency Savings",
        type: "savings",
        accountNumber: "0987654321",
        balance: "12750.00",
        icon: "fas fa-piggy-bank",
        color: "#10b981",
        createdAt: new Date()
      },
      {
        id: "account-3",
        userId: mockUserId,
        name: "Chase Credit Card",
        type: "credit_card",
        accountNumber: "5555123456789",
        balance: "-2340.50",
        icon: "fas fa-credit-card",
        color: "#dc2626",
        createdAt: new Date()
      }
    ];
    
    sampleAccounts.forEach(account => {
      this.accounts.set(account.id, account as Account);
    });
    
    // Sample expenses
    const sampleExpenses = [
      {
        id: "expense-1",
        userId: mockUserId,
        description: "Mortgage Payment",
        amount: "2450.00",
        dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
        paymentSource: "checking",
        category: "Housing",
        source: "csv",
        isPaid: false,
        createdAt: new Date()
      },
      {
        id: "expense-2",
        userId: mockUserId,
        description: "Electric Bill",
        amount: "165.75",
        dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000), // 5 days from now
        paymentSource: "checking",
        category: "Utilities",
        source: "csv",
        isPaid: false,
        createdAt: new Date()
      },
      {
        id: "expense-3",
        userId: mockUserId,
        description: "Car Payment",
        amount: "485.00",
        dueDate: new Date(Date.now() + 12 * 24 * 60 * 60 * 1000), // 12 days from now
        paymentSource: "checking",
        category: "Transportation",
        source: "csv",
        isPaid: false,
        createdAt: new Date()
      }
    ];
    
    sampleExpenses.forEach(expense => {
      this.expenses.set(expense.id, expense as Expense);
    });
    
    // Sample pay period
    const samplePayPeriod = {
      id: "payperiod-1",
      userId: mockUserId,
      frequency: "bi-weekly",
      amount: "4250.00",
      nextPayDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000), // 14 days from now
      source: "manual",
      createdAt: new Date()
    };
    
    this.payPeriods.set(samplePayPeriod.id, samplePayPeriod as PayPeriod);
    
    // Sample calendar events
    const sampleEvents = [
      {
        id: "event-1",
        userId: mockUserId,
        title: "Salary Deposit",
        amount: "4250.00",
        date: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
        dueDate: null,
        category: "income",
        source: "manual",
        icloudId: null,
        icon: "fas fa-dollar-sign",
        color: "#16a34a",
        createdAt: new Date()
      }
    ];
    
    sampleEvents.forEach(event => {
      this.calendarEvents.set(event.id, event as CalendarEvent);
    });
    
    // Sample note
    const sampleNote = {
      id: "note-1",
      userId: mockUserId,
      title: "Budget Review for March",
      content: "Need to review monthly budget allocations. Consider increasing emergency fund contribution by $200/month. Also look into refinancing options for the mortgage.",
      category: "Budgeting",
      createdAt: new Date(),
      updatedAt: new Date()
    };
    
    this.notes.set(sampleNote.id, sampleNote as Note);
  }

  // Users
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.username === username);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  // Accounts
  async getAccountsByUserId(userId: string): Promise<Account[]> {
    return Array.from(this.accounts.values()).filter(account => account.userId === userId);
  }

  async getAccount(id: string): Promise<Account | undefined> {
    return this.accounts.get(id);
  }

  async createAccount(insertAccount: InsertAccount): Promise<Account> {
    const id = randomUUID();
    const account: Account = { ...insertAccount, id, createdAt: new Date() };
    this.accounts.set(id, account);
    return account;
  }

  async updateAccount(id: string, updates: Partial<Account>): Promise<Account | undefined> {
    const account = this.accounts.get(id);
    if (!account) return undefined;
    const updatedAccount = { ...account, ...updates };
    this.accounts.set(id, updatedAccount);
    return updatedAccount;
  }

  async deleteAccount(id: string): Promise<boolean> {
    return this.accounts.delete(id);
  }

  // Transactions
  async getTransactionsByAccountId(accountId: string): Promise<Transaction[]> {
    return Array.from(this.transactions.values()).filter(transaction => transaction.accountId === accountId);
  }

  async createTransaction(insertTransaction: InsertTransaction): Promise<Transaction> {
    const id = randomUUID();
    const transaction: Transaction = { ...insertTransaction, id, createdAt: new Date() };
    this.transactions.set(id, transaction);
    return transaction;
  }

  async createBulkTransactions(insertTransactions: InsertTransaction[]): Promise<Transaction[]> {
    const transactions = insertTransactions.map(insertTransaction => {
      const id = randomUUID();
      const transaction: Transaction = { ...insertTransaction, id, createdAt: new Date() };
      this.transactions.set(id, transaction);
      return transaction;
    });
    return transactions;
  }

  // Calendar Events
  async getCalendarEventsByUserId(userId: string): Promise<CalendarEvent[]> {
    return Array.from(this.calendarEvents.values()).filter(event => event.userId === userId);
  }

  async createCalendarEvent(insertEvent: InsertCalendarEvent): Promise<CalendarEvent> {
    const id = randomUUID();
    const event: CalendarEvent = { 
      ...insertEvent, 
      id, 
      createdAt: new Date(),
      amount: insertEvent.amount || null,
      dueDate: insertEvent.dueDate || null,
      source: insertEvent.source || "manual",
      icloudId: insertEvent.icloudId || null
    };
    this.calendarEvents.set(id, event);
    return event;
  }

  async updateCalendarEvent(id: string, updates: Partial<CalendarEvent>): Promise<CalendarEvent | undefined> {
    const event = this.calendarEvents.get(id);
    if (!event) return undefined;
    const updatedEvent = { ...event, ...updates };
    this.calendarEvents.set(id, updatedEvent);
    return updatedEvent;
  }

  async deleteCalendarEvent(id: string): Promise<boolean> {
    return this.calendarEvents.delete(id);
  }

  // Pay Periods
  async getPayPeriodsByUserId(userId: string): Promise<PayPeriod[]> {
    return Array.from(this.payPeriods.values()).filter(payPeriod => payPeriod.userId === userId);
  }

  async createPayPeriod(insertPayPeriod: InsertPayPeriod): Promise<PayPeriod> {
    const id = randomUUID();
    const payPeriod: PayPeriod = { 
      ...insertPayPeriod, 
      id, 
      createdAt: new Date(),
      source: insertPayPeriod.source || "manual"
    };
    this.payPeriods.set(id, payPeriod);
    return payPeriod;
  }

  async updatePayPeriod(id: string, updates: Partial<PayPeriod>): Promise<PayPeriod | undefined> {
    const payPeriod = this.payPeriods.get(id);
    if (!payPeriod) return undefined;
    const updatedPayPeriod = { ...payPeriod, ...updates };
    this.payPeriods.set(id, updatedPayPeriod);
    return updatedPayPeriod;
  }

  // Notes
  async getNotesByUserId(userId: string): Promise<Note[]> {
    return Array.from(this.notes.values()).filter(note => note.userId === userId);
  }

  async createNote(insertNote: InsertNote): Promise<Note> {
    const id = randomUUID();
    const note: Note = { 
      ...insertNote, 
      id, 
      createdAt: new Date(), 
      updatedAt: new Date() 
    };
    this.notes.set(id, note);
    return note;
  }

  async updateNote(id: string, updates: Partial<Note>): Promise<Note | undefined> {
    const note = this.notes.get(id);
    if (!note) return undefined;
    const updatedNote = { ...note, ...updates, updatedAt: new Date() };
    this.notes.set(id, updatedNote);
    return updatedNote;
  }

  async deleteNote(id: string): Promise<boolean> {
    return this.notes.delete(id);
  }

  // Expenses
  async getExpensesByUserId(userId: string): Promise<Expense[]> {
    return Array.from(this.expenses.values()).filter(expense => expense.userId === userId);
  }

  async createExpense(insertExpense: InsertExpense): Promise<Expense> {
    const id = randomUUID();
    const expense: Expense = { 
      ...insertExpense, 
      id, 
      createdAt: new Date(),
      source: insertExpense.source || "csv",
      isPaid: insertExpense.isPaid || false
    };
    this.expenses.set(id, expense);
    return expense;
  }

  async createBulkExpenses(insertExpenses: InsertExpense[]): Promise<Expense[]> {
    const expenses = insertExpenses.map(insertExpense => {
      const id = randomUUID();
      const expense: Expense = { 
        ...insertExpense, 
        id, 
        createdAt: new Date(),
        source: insertExpense.source || "csv",
        isPaid: insertExpense.isPaid || false
      };
      this.expenses.set(id, expense);
      return expense;
    });
    return expenses;
  }

  async updateExpense(id: string, updates: Partial<Expense>): Promise<Expense | undefined> {
    const expense = this.expenses.get(id);
    if (!expense) return undefined;
    const updatedExpense = { ...expense, ...updates };
    this.expenses.set(id, updatedExpense);
    return updatedExpense;
  }

  async deleteExpense(id: string): Promise<boolean> {
    return this.expenses.delete(id);
  }

  // iCloud Config
  async getIcloudConfigByUserId(userId: string): Promise<IcloudConfig | undefined> {
    return Array.from(this.icloudConfigs.values()).find(config => config.userId === userId);
  }

  async createIcloudConfig(insertConfig: InsertIcloudConfig): Promise<IcloudConfig> {
    const id = randomUUID();
    const config: IcloudConfig = { 
      ...insertConfig, 
      id, 
      createdAt: new Date(),
      calendarId: insertConfig.calendarId || null,
      lastSync: insertConfig.lastSync || null,
      syncEnabled: insertConfig.syncEnabled || false
    };
    this.icloudConfigs.set(id, config);
    return config;
  }

  async updateIcloudConfig(id: string, updates: Partial<IcloudConfig>): Promise<IcloudConfig | undefined> {
    const config = this.icloudConfigs.get(id);
    if (!config) return undefined;
    const updatedConfig = { ...config, ...updates };
    this.icloudConfigs.set(id, updatedConfig);
    return updatedConfig;
  }
}

export const storage = new MemStorage();

import { type User, type InsertUser, type Account, type InsertAccount, type Transaction, type InsertTransaction, type CalendarEvent, type InsertCalendarEvent, type PayPeriod, type InsertPayPeriod, type Note, type InsertNote } from "@shared/schema";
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
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private accounts: Map<string, Account>;
  private transactions: Map<string, Transaction>;
  private calendarEvents: Map<string, CalendarEvent>;
  private payPeriods: Map<string, PayPeriod>;
  private notes: Map<string, Note>;

  constructor() {
    this.users = new Map();
    this.accounts = new Map();
    this.transactions = new Map();
    this.calendarEvents = new Map();
    this.payPeriods = new Map();
    this.notes = new Map();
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
    const event: CalendarEvent = { ...insertEvent, id, createdAt: new Date() };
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
    const payPeriod: PayPeriod = { ...insertPayPeriod, id, createdAt: new Date() };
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
}

export const storage = new MemStorage();

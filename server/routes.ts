import type { Express } from "express";
import { createServer, type Server } from "http";
import multer from "multer";
import { storage } from "./storage";
import { insertAccountSchema, insertTransactionSchema, insertCalendarEventSchema, insertPayPeriodSchema, insertNoteSchema, insertExpenseSchema, insertIcloudConfigSchema } from "@shared/schema";

const upload = multer({ storage: multer.memoryStorage() });

export async function registerRoutes(app: Express): Promise<Server> {
  // Mock user ID for demo purposes
  const mockUserId = "mock-user-id";

  // Accounts
  app.get("/api/accounts", async (req, res) => {
    try {
      const accounts = await storage.getAccountsByUserId(mockUserId);
      res.json(accounts);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch accounts" });
    }
  });

  app.post("/api/accounts", async (req, res) => {
    try {
      const accountData = insertAccountSchema.parse({ ...req.body, userId: mockUserId });
      const account = await storage.createAccount(accountData);
      res.json(account);
    } catch (error) {
      res.status(400).json({ message: "Invalid account data" });
    }
  });

  app.put("/api/accounts/:id", async (req, res) => {
    try {
      const account = await storage.updateAccount(req.params.id, req.body);
      if (!account) {
        return res.status(404).json({ message: "Account not found" });
      }
      res.json(account);
    } catch (error) {
      res.status(500).json({ message: "Failed to update account" });
    }
  });

  app.delete("/api/accounts/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteAccount(req.params.id);
      if (!deleted) {
        return res.status(404).json({ message: "Account not found" });
      }
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ message: "Failed to delete account" });
    }
  });

  // Transactions
  app.get("/api/accounts/:accountId/transactions", async (req, res) => {
    try {
      const transactions = await storage.getTransactionsByAccountId(req.params.accountId);
      res.json(transactions);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch transactions" });
    }
  });

  app.post("/api/transactions", async (req, res) => {
    try {
      const transactionData = insertTransactionSchema.parse(req.body);
      const transaction = await storage.createTransaction(transactionData);
      res.json(transaction);
    } catch (error) {
      res.status(400).json({ message: "Invalid transaction data" });
    }
  });

  app.post("/api/transactions/bulk", async (req, res) => {
    try {
      const transactionsData = req.body.map((t: any) => insertTransactionSchema.parse(t));
      const transactions = await storage.createBulkTransactions(transactionsData);
      res.json(transactions);
    } catch (error) {
      res.status(400).json({ message: "Invalid transaction data" });
    }
  });

  // Calendar Events
  app.get("/api/calendar-events", async (req, res) => {
    try {
      const events = await storage.getCalendarEventsByUserId(mockUserId);
      res.json(events);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch calendar events" });
    }
  });

  app.post("/api/calendar-events", async (req, res) => {
    try {
      const eventData = insertCalendarEventSchema.parse({ ...req.body, userId: mockUserId });
      const event = await storage.createCalendarEvent(eventData);
      res.json(event);
    } catch (error) {
      res.status(400).json({ message: "Invalid event data" });
    }
  });

  app.put("/api/calendar-events/:id", async (req, res) => {
    try {
      const event = await storage.updateCalendarEvent(req.params.id, req.body);
      if (!event) {
        return res.status(404).json({ message: "Event not found" });
      }
      res.json(event);
    } catch (error) {
      res.status(500).json({ message: "Failed to update event" });
    }
  });

  app.delete("/api/calendar-events/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteCalendarEvent(req.params.id);
      if (!deleted) {
        return res.status(404).json({ message: "Event not found" });
      }
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ message: "Failed to delete event" });
    }
  });

  // Pay Periods
  app.get("/api/pay-periods", async (req, res) => {
    try {
      const payPeriods = await storage.getPayPeriodsByUserId(mockUserId);
      res.json(payPeriods);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch pay periods" });
    }
  });

  app.post("/api/pay-periods", async (req, res) => {
    try {
      const payPeriodData = insertPayPeriodSchema.parse({ ...req.body, userId: mockUserId });
      const payPeriod = await storage.createPayPeriod(payPeriodData);
      res.json(payPeriod);
    } catch (error) {
      res.status(400).json({ message: "Invalid pay period data" });
    }
  });

  app.put("/api/pay-periods/:id", async (req, res) => {
    try {
      const payPeriod = await storage.updatePayPeriod(req.params.id, req.body);
      if (!payPeriod) {
        return res.status(404).json({ message: "Pay period not found" });
      }
      res.json(payPeriod);
    } catch (error) {
      res.status(500).json({ message: "Failed to update pay period" });
    }
  });

  // Notes
  app.get("/api/notes", async (req, res) => {
    try {
      const notes = await storage.getNotesByUserId(mockUserId);
      res.json(notes);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch notes" });
    }
  });

  app.post("/api/notes", async (req, res) => {
    try {
      const noteData = insertNoteSchema.parse({ ...req.body, userId: mockUserId });
      const note = await storage.createNote(noteData);
      res.json(note);
    } catch (error) {
      res.status(400).json({ message: "Invalid note data" });
    }
  });

  app.put("/api/notes/:id", async (req, res) => {
    try {
      const note = await storage.updateNote(req.params.id, req.body);
      if (!note) {
        return res.status(404).json({ message: "Note not found" });
      }
      res.json(note);
    } catch (error) {
      res.status(500).json({ message: "Failed to update note" });
    }
  });

  app.delete("/api/notes/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteNote(req.params.id);
      if (!deleted) {
        return res.status(404).json({ message: "Note not found" });
      }
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ message: "Failed to delete note" });
    }
  });

  // Expenses
  app.get("/api/expenses", async (req, res) => {
    try {
      const expenses = await storage.getExpensesByUserId(mockUserId);
      res.json(expenses);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch expenses" });
    }
  });

  app.post("/api/expenses", async (req, res) => {
    try {
      const expenseData = insertExpenseSchema.parse({ ...req.body, userId: mockUserId });
      const expense = await storage.createExpense(expenseData);
      res.json(expense);
    } catch (error) {
      res.status(400).json({ message: "Invalid expense data" });
    }
  });

  app.post("/api/expenses/bulk", async (req, res) => {
    try {
      const expensesData = req.body.map((e: any) => insertExpenseSchema.parse({ ...e, userId: mockUserId }));
      const expenses = await storage.createBulkExpenses(expensesData);
      res.json(expenses);
    } catch (error) {
      res.status(400).json({ message: "Invalid expense data" });
    }
  });

  app.put("/api/expenses/:id", async (req, res) => {
    try {
      const expense = await storage.updateExpense(req.params.id, req.body);
      if (!expense) {
        return res.status(404).json({ message: "Expense not found" });
      }
      res.json(expense);
    } catch (error) {
      res.status(500).json({ message: "Failed to update expense" });
    }
  });

  app.delete("/api/expenses/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteExpense(req.params.id);
      if (!deleted) {
        return res.status(404).json({ message: "Expense not found" });
      }
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ message: "Failed to delete expense" });
    }
  });

  // iCloud Config
  app.get("/api/icloud-config", async (req, res) => {
    try {
      const config = await storage.getIcloudConfigByUserId(mockUserId);
      res.json(config);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch iCloud config" });
    }
  });

  app.post("/api/icloud-config", async (req, res) => {
    try {
      const configData = insertIcloudConfigSchema.parse({ ...req.body, userId: mockUserId });
      const config = await storage.createIcloudConfig(configData);
      res.json(config);
    } catch (error) {
      res.status(400).json({ message: "Invalid iCloud config data" });
    }
  });

  app.put("/api/icloud-config/:id", async (req, res) => {
    try {
      const config = await storage.updateIcloudConfig(req.params.id, req.body);
      if (!config) {
        return res.status(404).json({ message: "iCloud config not found" });
      }
      res.json(config);
    } catch (error) {
      res.status(500).json({ message: "Failed to update iCloud config" });
    }
  });

  // iCloud Calendar Sync
  app.post("/api/sync-icloud-calendar", async (req, res) => {
    try {
      // Mock iCloud calendar sync
      const mockEvents = [
        {
          title: "Mortgage Payment",
          amount: "2450.00",
          date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
          category: "payment",
          source: "icloud",
          icloudId: "event_1",
          icon: "fas fa-home",
          color: "#dc2626"
        },
        {
          title: "Salary Deposit",
          amount: "4250.00",
          date: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
          category: "income",
          source: "icloud",
          icloudId: "event_2",
          icon: "fas fa-dollar-sign",
          color: "#16a34a"
        }
      ];

      const events = await Promise.all(
        mockEvents.map(event => storage.createCalendarEvent({ ...event, userId: mockUserId }))
      );

      res.json({ message: `Synced ${events.length} events from iCloud Calendar`, events });
    } catch (error) {
      res.status(500).json({ message: "Failed to sync iCloud calendar" });
    }
  });

  // File upload endpoint
  app.post("/api/upload", upload.single("file"), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ message: "No file uploaded" });
      }

      const fileContent = req.file.buffer.toString("utf-8");
      const transactions: any[] = [];

      const expenses: any[] = [];
      const payPeriods: any[] = [];

      // Enhanced CSV parsing for different file types
      if (req.file.mimetype === "text/csv") {
        const lines = fileContent.split("\n").slice(1); // Skip header
        const fileType = req.body.fileType || 'transactions';

        for (const line of lines) {
          if (line.trim()) {
            const fields = line.split(",");
            
            if (fileType === 'expenses') {
              // Expected format: description, amount, dueDate, paymentSource, category
              const [description, amount, dueDate, paymentSource, category] = fields;
              expenses.push({
                userId: mockUserId,
                description: description?.trim(),
                amount: Math.abs(parseFloat(amount)), // Always positive for expenses
                dueDate: new Date(dueDate?.trim()),
                paymentSource: paymentSource?.trim() || "checking",
                category: category?.trim() || "Other",
                source: "csv",
                isPaid: false
              });
            } else if (fileType === 'payperiods') {
              // Expected format: frequency, amount, nextPayDate
              const [frequency, amount, nextPayDate] = fields;
              payPeriods.push({
                userId: mockUserId,
                frequency: frequency?.trim(),
                amount: parseFloat(amount),
                nextPayDate: new Date(nextPayDate?.trim()),
                source: "csv"
              });
            } else {
              // Default to transactions
              const [date, description, amount, category, accountId] = fields;
              transactions.push({
                accountId: accountId?.trim() || req.body.accountId,
                amount: parseFloat(amount),
                description: description?.trim(),
                category: category?.trim() || "Other",
                date: new Date(date?.trim()),
                type: parseFloat(amount) >= 0 ? "income" : "expense",
              });
            }
          }
        }
      }

      let importCount = 0;
      const results: any = {};

      if (transactions.length > 0) {
        await storage.createBulkTransactions(transactions);
        importCount += transactions.length;
        results.transactions = transactions.length;
      }

      if (expenses.length > 0) {
        await storage.createBulkExpenses(expenses);
        importCount += expenses.length;
        results.expenses = expenses.length;
      }

      if (payPeriods.length > 0) {
        for (const payPeriod of payPeriods) {
          await storage.createPayPeriod(payPeriod);
        }
        importCount += payPeriods.length;
        results.payPeriods = payPeriods.length;
      }

      res.json({ 
        message: `Imported ${importCount} items`, 
        details: results
      });
    } catch (error) {
      res.status(500).json({ message: "Failed to process file" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}

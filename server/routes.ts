import type { Express } from "express";
import { createServer, type Server } from "http";
import multer from "multer";
import { storage } from "./storage";
import { insertAccountSchema, insertTransactionSchema, insertCalendarEventSchema, insertPayPeriodSchema, insertNoteSchema } from "@shared/schema";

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

  // File upload endpoint
  app.post("/api/upload", upload.single("file"), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ message: "No file uploaded" });
      }

      const fileContent = req.file.buffer.toString("utf-8");
      const transactions: any[] = [];

      // Basic CSV parsing (for demo - in production, use proper CSV parser)
      if (req.file.mimetype === "text/csv") {
        const lines = fileContent.split("\n").slice(1); // Skip header
        for (const line of lines) {
          if (line.trim()) {
            const [date, description, amount, category, accountId] = line.split(",");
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

      if (transactions.length > 0) {
        await storage.createBulkTransactions(transactions);
      }

      res.json({ message: `Imported ${transactions.length} transactions` });
    } catch (error) {
      res.status(500).json({ message: "Failed to process file" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}

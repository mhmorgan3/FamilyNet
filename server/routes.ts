import type { Express } from "express";
import { createServer, type Server } from "http";
import multer from "multer";
import { randomUUID } from "crypto";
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

  // File upload endpoint with variable expense analysis
  app.post("/api/upload", upload.single("file"), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ message: "No file uploaded" });
      }

      const fileContent = req.file.buffer.toString("utf-8");
      const fileType = req.body.fileType || 'transactions';
      const lines = fileContent.split("\n").filter(line => line.trim());
      
      if (lines.length === 0) {
        return res.status(400).json({ message: "Empty file" });
      }
      
      const headers = lines[0].split(',').map(h => h.trim().toLowerCase());
      const dataLines = lines.slice(1);
      
      const transactions: any[] = [];
      const expenses: any[] = [];
      const payPeriods: any[] = [];
      const variableExpenseEstimates = new Map();

      for (const line of dataLines) {
        if (line.trim()) {
          const values = line.split(',').map(v => v.trim());
          if (values.length < headers.length) continue;
          
          const rowData: any = {};
          headers.forEach((header, index) => {
            rowData[header] = values[index];
          });
          
          if (fileType === 'transactions') {
            // Process transaction data and analyze variable expenses
            const category = categorizeTransaction(rowData.description || '', rowData.category || '');
            const amount = Math.abs(parseFloat(rowData.amount || '0'));
            
            // Track variable expenses for estimation
            if (isVariableExpense(category) && amount > 0) {
              if (!variableExpenseEstimates.has(category)) {
                variableExpenseEstimates.set(category, []);
              }
              variableExpenseEstimates.get(category).push({
                amount,
                date: new Date(rowData.date || Date.now()),
                description: rowData.description
              });
            }
            
            // Save transaction
            transactions.push({
              accountId: rowData.accountid || 'account-1',
              amount: parseFloat(rowData.amount || '0'),
              description: rowData.description || 'Unknown',
              category: category,
              date: new Date(rowData.date || Date.now()),
              type: parseFloat(rowData.amount || '0') >= 0 ? "income" : "expense",
            });
            
          } else if (fileType === 'expenses') {
            // Expected format: description, amount, dueDate, paymentSource, category
            expenses.push({
              userId: mockUserId,
              description: rowData.description || 'Unknown Expense',
              amount: Math.abs(parseFloat(rowData.amount || '0')).toString(),
              dueDate: new Date(rowData.duedate || Date.now()),
              paymentSource: rowData.paymentsource || 'checking',
              category: rowData.category || 'Other',
              source: 'csv',
              isPaid: false
            });
            
          } else if (fileType === 'payperiods') {
            // Expected format: frequency, amount, nextPayDate
            payPeriods.push({
              userId: mockUserId,
              frequency: rowData.frequency || 'bi-weekly',
              amount: parseFloat(rowData.amount || '0').toString(),
              nextPayDate: new Date(rowData.nextpaydate || Date.now()),
              source: 'csv'
            });
          }
        }
      }

      let importCount = 0;
      const results: any = {};

      // Save transactions
      if (transactions.length > 0) {
        await storage.createBulkTransactions(transactions);
        importCount += transactions.length;
        results.transactions = transactions.length;
      }

      // Save expenses
      if (expenses.length > 0) {
        await storage.createBulkExpenses(expenses);
        importCount += expenses.length;
        results.expenses = expenses.length;
      }

      // Save pay periods
      if (payPeriods.length > 0) {
        for (const payPeriod of payPeriods) {
          await storage.createPayPeriod(payPeriod);
        }
        importCount += payPeriods.length;
        results.payPeriods = payPeriods.length;
      }

      // Generate and save variable expense estimates
      if (variableExpenseEstimates.size > 0) {
        const estimates = calculateVariableExpenseEstimates(variableExpenseEstimates);
        
        for (const [category, estimate] of Array.from(estimates.entries())) {
          const expenseData = {
            userId: mockUserId,
            description: `Estimated ${category} (Monthly Average)`,
            amount: estimate.monthlyAverage.toString(),
            dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
            paymentSource: 'checking',
            category: category,
            source: 'estimated',
            isPaid: false
          };
          
          await storage.createExpense(expenseData);
        }
        
        results.variableEstimates = estimates.size;
        results.estimateDetails = Object.fromEntries(estimates);
      }

      res.json({ 
        message: `Processed ${importCount} items` + (results.variableEstimates ? ` and generated ${results.variableEstimates} variable expense estimates` : ''),
        details: results
      });
    } catch (error) {
      console.error("Upload error:", error);
      res.status(500).json({ message: "Failed to process file" });
    }
  });

  // Helper function to categorize transactions
  function categorizeTransaction(description: string, existingCategory?: string): string {
    if (existingCategory && existingCategory.toLowerCase() !== 'other') {
      return existingCategory;
    }
    
    const desc = description.toLowerCase();
    
    // Utilities
    if (desc.includes('electric') || desc.includes('power') || desc.includes('pge') || desc.includes('edison')) return 'Utilities - Electric';
    if (desc.includes('water') || desc.includes('sewer') || desc.includes('utility')) return 'Utilities - Water';
    if (desc.includes('gas') || desc.includes('natural gas')) return 'Utilities - Gas';
    if (desc.includes('internet') || desc.includes('cable') || desc.includes('comcast') || desc.includes('att')) return 'Utilities - Internet';
    if (desc.includes('phone') || desc.includes('mobile') || desc.includes('verizon') || desc.includes('tmobile')) return 'Utilities - Phone';
    
    // Food & Groceries
    if (desc.includes('grocery') || desc.includes('safeway') || desc.includes('kroger') || desc.includes('walmart') || desc.includes('target') || desc.includes('costco')) return 'Food - Groceries';
    if (desc.includes('restaurant') || desc.includes('food') || desc.includes('coffee') || desc.includes('starbucks') || desc.includes('mcdonalds')) return 'Food - Dining';
    
    // Transportation
    if (desc.includes('gas') && (desc.includes('station') || desc.includes('chevron') || desc.includes('shell') || desc.includes('exxon'))) return 'Transportation - Fuel';
    if (desc.includes('parking') || desc.includes('toll') || desc.includes('uber') || desc.includes('lyft')) return 'Transportation - Other';
    
    // Entertainment
    if (desc.includes('netflix') || desc.includes('spotify') || desc.includes('amazon prime') || desc.includes('subscription')) return 'Entertainment - Subscriptions';
    if (desc.includes('movie') || desc.includes('entertainment') || desc.includes('game')) return 'Entertainment - Other';
    
    return existingCategory || 'Other';
  }

  // Helper function to identify variable expenses
  function isVariableExpense(category: string): boolean {
    const variableCategories = [
      'Utilities - Electric',
      'Utilities - Water', 
      'Utilities - Gas',
      'Food - Groceries',
      'Food - Dining',
      'Transportation - Fuel',
      'Entertainment - Subscriptions'
    ];
    
    return variableCategories.includes(category);
  }

  // Helper function to calculate expense estimates
  function calculateVariableExpenseEstimates(expenseMap: Map<string, any[]>): Map<string, any> {
    const estimates = new Map();
    
    for (const [category, transactions] of Array.from(expenseMap.entries())) {
      if (transactions.length === 0) continue;
      
      const amounts = transactions.map((t: any) => t.amount);
      const total = amounts.reduce((sum: number, amt: number) => sum + amt, 0);
      const average = total / amounts.length;
      
      // Calculate monthly estimate based on transaction frequency
      const dateRange = Math.max(
        ...transactions.map((t: any) => t.date.getTime())
      ) - Math.min(
        ...transactions.map((t: any) => t.date.getTime())
      );
      
      const daysSpan = dateRange / (1000 * 60 * 60 * 24) || 30;
      const monthlyAverage = (total / daysSpan) * 30;
      
      estimates.set(category, {
        transactionCount: transactions.length,
        total,
        average,
        monthlyAverage: Math.round(monthlyAverage * 100) / 100,
        dateRange: Math.round(daysSpan)
      });
    }
    
    return estimates;
  }

  const httpServer = createServer(app);
  return httpServer;
}

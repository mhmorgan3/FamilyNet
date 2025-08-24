import { ChartLine, Clock, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import QuickStats from "@/components/quick-stats";
import CalendarCountdown from "@/components/calendar-countdown";
import PaymentSources from "@/components/payment-sources";
import ExpenseAnalytics from "@/components/expense-analytics";
import BalanceProjection from "@/components/balance-projection";
import DataImport from "@/components/data-import";
import ExpenseTracker from "@/components/expense-tracker";
import FileBrowser from "@/components/file-browser";
import VariableExpenseTracker from "@/components/variable-expense-tracker";
import { useQuery } from "@tanstack/react-query";

export default function Dashboard() {
  const { data: accounts } = useQuery({
    queryKey: ["/api/accounts"],
  });

  const { data: events } = useQuery({
    queryKey: ["/api/calendar-events"],
  });

  const { data: notes } = useQuery({
    queryKey: ["/api/notes"],
  });

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-gray-900" data-testid="dashboard-title">
              Financial Dashboard
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Overview of your family's financial health
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <Button 
              className="bg-primary text-white hover:bg-blue-700" 
              data-testid="sync-icloud-button"
              onClick={() => {
                fetch('/api/sync-icloud-calendar', { method: 'POST' })
                  .then(response => response.json())
                  .then(() => window.location.reload())
                  .catch(error => console.error('Sync failed:', error));
              }}
            >
              <RefreshCw className="mr-2 h-4 w-4" />
              Sync iCloud
            </Button>
            <div className="flex items-center space-x-2 text-sm text-gray-500">
              <Clock className="h-4 w-4" />
              <span>Last updated: 2 minutes ago</span>
            </div>
          </div>
        </div>
      </header>

      <div className="p-6 overflow-y-auto h-full">
        {/* Quick Stats */}
        <QuickStats />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Calendar & Countdowns */}
          <div className="lg:col-span-2">
            <CalendarCountdown />
          </div>

          {/* Payment Sources */}
          <PaymentSources />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Upcoming Expenses */}
          <ExpenseTracker />

          {/* Variable Expense Estimates */}
          <VariableExpenseTracker />
        </div>
        
        <div className="mb-8">
          {/* Balance Projection */}
          <BalanceProjection />
        </div>

        {/* Data Import */}
        <FileBrowser />

        {/* Recent Notes */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Recent Financial Notes</h3>
            <Button className="bg-primary text-white hover:bg-blue-700" data-testid="new-note-button">
              <i className="fas fa-plus mr-2"></i>
              New Note
            </Button>
          </div>

          <div className="space-y-4">
            {notes && Array.isArray(notes) && notes.length > 0 ? (
              notes.slice(0, 3).map((note: any) => (
                <div
                  key={note.id}
                  className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors"
                  data-testid={`note-item-${note.id}`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-900 mb-1">{note.title}</h4>
                      <p className="text-sm text-gray-600 mb-2">
                        {note.content.substring(0, 100)}...
                      </p>
                      <div className="flex items-center text-xs text-gray-500">
                        <i className="fas fa-sticky-note mr-1"></i>
                        <span>Updated {new Date(note.updatedAt).toLocaleDateString()}</span>
                        <span className="mx-2">•</span>
                        <span>{note.category}</span>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm" data-testid={`view-note-${note.id}`}>
                      <i className="fas fa-chevron-right"></i>
                    </Button>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-8 text-gray-500">
                <p>No notes yet. Create your first financial note!</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

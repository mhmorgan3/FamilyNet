import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useQuery } from "@tanstack/react-query";
import { Expense } from "@shared/schema";
import { formatDistanceToNow, isAfter } from "date-fns";
import { Clock, DollarSign, AlertCircle } from "lucide-react";

export default function ExpenseTracker() {
  const { data: expenses, isLoading } = useQuery({
    queryKey: ["/api/expenses"],
  });

  const { data: payPeriods } = useQuery({
    queryKey: ["/api/pay-periods"],
  });

  // Get next paycheck date
  const nextPayDate = payPeriods && Array.isArray(payPeriods) && payPeriods.length > 0 
    ? new Date(payPeriods[0].nextPayDate) 
    : new Date(Date.now() + 14 * 24 * 60 * 60 * 1000); // Default 14 days

  // Filter expenses due before next paycheck
  const upcomingExpenses = expenses && Array.isArray(expenses) ? expenses.filter((expense: Expense) => {
    const dueDate = new Date(expense.dueDate);
    return !expense.isPaid && 
           isAfter(dueDate, new Date()) && 
           dueDate <= nextPayDate;
  }).sort((a: Expense, b: Expense) => 
    new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime()
  ) : [];

  const totalUpcoming = upcomingExpenses.reduce((sum: number, expense: Expense) => 
    sum + parseFloat(expense.amount), 0
  );

  const getPaymentSourceColor = (source: string) => {
    switch (source.toLowerCase()) {
      case 'checking':
        return 'bg-blue-100 text-blue-800';
      case 'savings':
        return 'bg-green-100 text-green-800';
      case 'credit_card':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category.toLowerCase()) {
      case 'housing':
        return 'bg-purple-100 text-purple-800';
      case 'food':
        return 'bg-yellow-100 text-yellow-800';
      case 'transportation':
        return 'bg-orange-100 text-orange-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Clock className="mr-2 h-5 w-5" />
            Expense Tracker
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="animate-pulse">
                <div className="h-16 bg-gray-200 rounded-lg"></div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center">
            <Clock className="mr-2 h-5 w-5" />
            Upcoming Expenses
          </CardTitle>
          <div className="text-right">
            <p className="text-2xl font-bold text-red-600" data-testid="total-upcoming-expenses">
              ${totalUpcoming.toLocaleString("en-US", { minimumFractionDigits: 2 })}
            </p>
            <p className="text-sm text-gray-500">
              Due by {nextPayDate.toLocaleDateString()}
            </p>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {upcomingExpenses.length > 0 ? (
            upcomingExpenses.map((expense: Expense) => {
              const daysUntil = Math.ceil(
                (new Date(expense.dueDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
              );
              
              return (
                <div
                  key={expense.id}
                  className="flex items-center justify-between p-4 bg-white border rounded-lg hover:shadow-md transition-shadow"
                  data-testid={`expense-${expense.id}`}
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                      <DollarSign className="h-6 w-6 text-red-600" />
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900" data-testid={`expense-description-${expense.id}`}>
                        {expense.description}
                      </h4>
                      <div className="flex items-center space-x-2 mt-1">
                        <Badge variant="outline" className={getCategoryColor(expense.category)}>
                          {expense.category}
                        </Badge>
                        <Badge variant="outline" className={getPaymentSourceColor(expense.paymentSource)}>
                          {expense.paymentSource}
                        </Badge>
                      </div>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <p className="text-lg font-bold text-gray-900" data-testid={`expense-amount-${expense.id}`}>
                      ${parseFloat(expense.amount).toLocaleString("en-US", { minimumFractionDigits: 2 })}
                    </p>
                    <div className="flex items-center text-sm text-gray-500">
                      {daysUntil <= 3 && (
                        <AlertCircle className="h-4 w-4 text-red-500 mr-1" />
                      )}
                      <span data-testid={`expense-due-${expense.id}`}>
                        {daysUntil === 0 ? "Due today" 
                         : daysUntil === 1 ? "Due tomorrow" 
                         : `Due in ${daysUntil} days`}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="text-center py-8 text-gray-500">
              <Clock className="h-12 w-12 text-gray-300 mx-auto mb-4" />
              <p>No upcoming expenses before next paycheck</p>
              <p className="text-sm mt-2">Upload your expense CSV to see upcoming bills</p>
            </div>
          )}
        </div>

        {(!expenses || !Array.isArray(expenses) || expenses.length === 0) && (
          <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="flex items-start">
              <AlertCircle className="h-5 w-5 text-blue-600 mt-0.5 mr-3" />
              <div>
                <h5 className="font-medium text-gray-900 mb-1">No expense data found</h5>
                <p className="text-sm text-gray-600 mb-2">
                  Upload your expense CSV file to track upcoming bills and payments
                </p>
                <p className="text-xs text-gray-500">
                  Expected format: description, amount, dueDate, paymentSource, category
                </p>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
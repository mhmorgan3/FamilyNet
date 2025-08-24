import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useQuery } from "@tanstack/react-query";
import { Expense } from "@shared/schema";
import { TrendingUp, Calculator, AlertCircle } from "lucide-react";

export default function VariableExpenseTracker() {
  const { data: expenses, isLoading } = useQuery({
    queryKey: ["/api/expenses"],
  });

  // Filter estimated expenses (from transaction analysis)
  const estimatedExpenses = expenses && Array.isArray(expenses) 
    ? expenses.filter((expense: Expense) => expense.source === 'estimated')
    : [];

  // Group by category
  const categoryTotals = estimatedExpenses.reduce((acc: any, expense: Expense) => {
    const category = expense.category;
    if (!acc[category]) {
      acc[category] = {
        total: 0,
        count: 0,
        expenses: []
      };
    }
    acc[category].total += parseFloat(expense.amount);
    acc[category].count += 1;
    acc[category].expenses.push(expense);
    return acc;
  }, {});

  const totalMonthlyEstimate = Object.values(categoryTotals).reduce(
    (sum: number, cat: any) => sum + cat.total, 0
  );

  const getCategoryColor = (category: string) => {
    if (category.includes('Utilities')) return 'bg-blue-100 text-blue-800';
    if (category.includes('Food')) return 'bg-green-100 text-green-800';
    if (category.includes('Transportation')) return 'bg-orange-100 text-orange-800';
    if (category.includes('Entertainment')) return 'bg-purple-100 text-purple-800';
    return 'bg-gray-100 text-gray-800';
  };

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <TrendingUp className="mr-2 h-5 w-5" />
            Variable Expense Estimates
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
            <TrendingUp className="mr-2 h-5 w-5" />
            Variable Expense Estimates
          </CardTitle>
          <div className="text-right">
            <p className="text-2xl font-bold text-orange-600" data-testid="total-variable-estimates">
              ${totalMonthlyEstimate.toLocaleString("en-US", { minimumFractionDigits: 2 })}
            </p>
            <p className="text-sm text-gray-500">Monthly estimate</p>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {Object.keys(categoryTotals).length > 0 ? (
            Object.entries(categoryTotals).map(([category, data]: [string, any]) => (
              <div
                key={category}
                className="flex items-center justify-between p-4 bg-white border rounded-lg hover:shadow-md transition-shadow"
                data-testid={`variable-expense-${category.replace(/\s+/g, '-').toLowerCase()}`}
              >
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                    <Calculator className="h-6 w-6 text-orange-600" />
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900" data-testid={`category-${category.replace(/\s+/g, '-').toLowerCase()}`}>
                      {category}
                    </h4>
                    <div className="flex items-center space-x-2 mt-1">
                      <Badge variant="outline" className={getCategoryColor(category)}>
                        Based on {data.count} transaction{data.count !== 1 ? 's' : ''}
                      </Badge>
                      <span className="text-sm text-gray-500">
                        Avg: ${(data.total / data.count).toLocaleString("en-US", { 
                          minimumFractionDigits: 2, 
                          maximumFractionDigits: 2 
                        })}
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="text-right">
                  <p className="text-lg font-bold text-gray-900" data-testid={`estimate-${category.replace(/\s+/g, '-').toLowerCase()}`}>
                    ${data.total.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                  </p>
                  <p className="text-sm text-gray-500">per month</p>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-8 text-gray-500">
              <Calculator className="h-12 w-12 text-gray-300 mx-auto mb-4" />
              <p>No variable expense estimates available</p>
              <p className="text-sm mt-2">Upload transaction CSV data to analyze spending patterns</p>
            </div>
          )}
        </div>

        {estimatedExpenses.length === 0 && (
          <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="flex items-start">
              <AlertCircle className="h-5 w-5 text-blue-600 mt-0.5 mr-3" />
              <div>
                <h5 className="font-medium text-gray-900 mb-1">Smart Expense Analysis</h5>
                <p className="text-sm text-gray-600 mb-2">
                  Upload your transaction CSV file to automatically estimate variable expenses like utilities, groceries, and fuel costs
                </p>
                <p className="text-xs text-gray-500">
                  Expected format: date, description, amount, category, accountId
                </p>
              </div>
            </div>
          </div>
        )}

        {Object.keys(categoryTotals).length > 0 && (
          <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
            <div className="flex items-start">
              <TrendingUp className="h-5 w-5 text-green-600 mt-0.5 mr-3" />
              <div>
                <h5 className="font-medium text-gray-900 mb-1">Estimates Generated</h5>
                <p className="text-sm text-gray-600">
                  These estimates are based on your transaction history. They help predict monthly variable costs for better budgeting.
                </p>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
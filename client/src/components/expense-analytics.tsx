import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PieChart } from "lucide-react";

export default function ExpenseAnalytics() {
  // Mock data for expense categories
  const expenseData = [
    { category: "Housing", amount: 2450, percentage: 45, color: "bg-blue-500" },
    { category: "Food", amount: 680, percentage: 12, color: "bg-green-500" },
    { category: "Transport", amount: 420, percentage: 8, color: "bg-yellow-500" },
    { category: "Other", amount: 890, percentage: 35, color: "bg-purple-500" },
  ];

  return (
    <Card className="bg-white rounded-xl shadow-sm border border-gray-200">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold text-gray-900">
            Expense Tracking
          </CardTitle>
          <div className="flex space-x-2">
            <Button 
              size="sm" 
              className="bg-gray-100 text-gray-700 hover:bg-gray-200"
              data-testid="filter-this-month"
            >
              This Month
            </Button>
            <Button 
              variant="outline" 
              size="sm"
              data-testid="filter-last-month"
            >
              Last Month
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {/* Chart Placeholder */}
        <div className="h-64 bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg flex items-center justify-center border border-gray-200 mb-6">
          <div className="text-center">
            <PieChart className="h-12 w-12 text-blue-600 mx-auto mb-3" />
            <p className="text-sm font-medium text-gray-700">Expense Categories</p>
            <p className="text-xs text-gray-500 mt-1">Visual breakdown coming soon</p>
          </div>
        </div>

        {/* Category Breakdown */}
        <div className="grid grid-cols-2 gap-4">
          {expenseData.map((item) => (
            <div key={item.category} className="text-center" data-testid={`expense-category-${item.category.toLowerCase()}`}>
              <div className="flex items-center justify-center mb-2">
                <div className={`w-3 h-3 ${item.color} rounded-full mr-2`}></div>
                <span className="text-sm text-gray-600">{item.category}</span>
              </div>
              <div className="text-lg font-bold text-gray-900" data-testid={`expense-amount-${item.category.toLowerCase()}`}>
                ${item.amount.toLocaleString()}
              </div>
              <div className="text-sm text-gray-500" data-testid={`expense-percentage-${item.category.toLowerCase()}`}>
                ({item.percentage}%)
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

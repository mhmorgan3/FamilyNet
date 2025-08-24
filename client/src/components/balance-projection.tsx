import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { TrendingUp, Info } from "lucide-react";

export default function BalanceProjection() {
  // Mock projection data
  const projectionData = {
    today: 12847,
    thirtyDays: 8340,
    ninetyDays: 15670,
  };

  const getProjectionColor = (amount: number) => {
    if (amount >= 10000) return "text-green-600";
    if (amount >= 5000) return "text-yellow-600";
    return "text-red-600";
  };

  return (
    <Card className="bg-white rounded-xl shadow-sm border border-gray-200">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold text-gray-900">
            Balance Projection
          </CardTitle>
          <Button variant="ghost" size="sm" data-testid="projection-info">
            <Info className="h-4 w-4 text-primary" />
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {/* Chart Placeholder */}
        <div className="h-64 bg-gradient-to-br from-green-50 to-blue-50 rounded-lg flex items-center justify-center border border-gray-200 mb-6">
          <div className="text-center">
            <TrendingUp className="h-12 w-12 text-green-600 mx-auto mb-3" />
            <p className="text-sm font-medium text-gray-700">90-Day Projection</p>
            <p className="text-xs text-gray-500 mt-1">Interactive chart coming soon</p>
          </div>
        </div>

        {/* Projection Timeline */}
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center">
            <div className="text-lg font-bold text-gray-900" data-testid="projection-today">
              ${projectionData.today.toLocaleString()}
            </div>
            <div className="text-sm text-gray-500">Today</div>
          </div>
          <div className="text-center">
            <div className={`text-lg font-bold ${getProjectionColor(projectionData.thirtyDays)}`} 
                 data-testid="projection-30-days">
              ${projectionData.thirtyDays.toLocaleString()}
            </div>
            <div className="text-sm text-gray-500">30 Days</div>
          </div>
          <div className="text-center">
            <div className={`text-lg font-bold ${getProjectionColor(projectionData.ninetyDays)}`} 
                 data-testid="projection-90-days">
              ${projectionData.ninetyDays.toLocaleString()}
            </div>
            <div className="text-sm text-gray-500">90 Days</div>
          </div>
        </div>

        {/* Projection Details */}
        <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <div className="flex items-start">
            <TrendingUp className="h-5 w-5 text-blue-600 mt-0.5 mr-3" />
            <div>
              <h5 className="font-medium text-gray-900 mb-1">Projection Insights</h5>
              <p className="text-sm text-gray-600 mb-2">
                Based on your spending patterns and upcoming income
              </p>
              <ul className="text-xs text-gray-600 space-y-1">
                <li>• Next paycheck: March 1st (+$4,250)</li>
                <li>• Large expenses: Mortgage payment (-$2,450)</li>
                <li>• Trend: Savings increasing by ~$1,200/month</li>
              </ul>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

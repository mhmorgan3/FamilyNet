import { Wallet, ArrowDown, Calendar, TrendingUp } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { useQuery } from "@tanstack/react-query";
import { Account, CalendarEvent, Expense, PayPeriod } from "@shared/schema";
import { calculateQuickStats } from "@/lib/financial-utils";

export default function QuickStats() {
  const { data: accounts } = useQuery({
    queryKey: ["/api/accounts"],
  });

  const { data: events } = useQuery({
    queryKey: ["/api/calendar-events"],
  });

  const { data: expenses } = useQuery({
    queryKey: ["/api/expenses"],
  });

  const { data: payPeriods } = useQuery({
    queryKey: ["/api/pay-periods"],
  });

  const stats = calculateQuickStats(
    (accounts as Account[]) || [], 
    (events as CalendarEvent[]) || [], 
    (expenses as Expense[]) || [], 
    (payPeriods as PayPeriod[]) || [], 
    0
  );

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      <Card className="bg-white rounded-xl shadow-sm border border-gray-200">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Current Balance</p>
              <p className="text-3xl font-bold text-gray-900" data-testid="current-balance">
                ${stats.currentBalance.toLocaleString("en-US", { minimumFractionDigits: 2 })}
              </p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <Wallet className="h-6 w-6 text-green-600" />
            </div>
          </div>
          <div className="mt-4 flex items-center">
            <span className="text-green-600 text-sm font-medium">+2.3%</span>
            <span className="text-gray-500 text-sm ml-2">from last month</span>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-white rounded-xl shadow-sm border border-gray-200">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Upcoming Expenses</p>
              <p className="text-3xl font-bold text-gray-900" data-testid="upcoming-expenses">
                ${stats.upcomingExpenses.toLocaleString("en-US", { minimumFractionDigits: 2 })}
              </p>
            </div>
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
              <ArrowDown className="h-6 w-6 text-red-600" />
            </div>
          </div>
          <div className="mt-4 flex items-center">
            <span className="text-gray-500 text-sm">Next 30 days</span>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-white rounded-xl shadow-sm border border-gray-200">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Next Paycheck</p>
              <p className="text-3xl font-bold text-gray-900" data-testid="next-paycheck">
                ${stats.nextPaycheck.toLocaleString("en-US", { minimumFractionDigits: 2 })}
              </p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Calendar className="h-6 w-6 text-blue-600" />
            </div>
          </div>
          <div className="mt-4 flex items-center">
            <span className="text-gray-500 text-sm">in {stats.daysToPaycheck} days</span>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-white rounded-xl shadow-sm border border-gray-200">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Net Projection</p>
              <p className={`text-3xl font-bold ${stats.netProjection >= 0 ? 'text-green-600' : 'text-red-600'}`} 
                 data-testid="net-projection">
                ${stats.netProjection.toLocaleString("en-US", { minimumFractionDigits: 2 })}
              </p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <TrendingUp className="h-6 w-6 text-green-600" />
            </div>
          </div>
          <div className="mt-4 flex items-center">
            <span className={`text-sm font-medium ${stats.netProjection >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {stats.netProjection >= 0 ? 'Healthy' : 'Attention Needed'}
            </span>
            <span className="text-gray-500 text-sm ml-2">30-day outlook</span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

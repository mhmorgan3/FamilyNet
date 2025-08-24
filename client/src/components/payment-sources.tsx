import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Filter, Plus } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { Account } from "@shared/schema";

export default function PaymentSources() {
  const { data: accounts, isLoading } = useQuery({
    queryKey: ["/api/accounts"],
  });

  const getAccountIcon = (type: string) => {
    switch (type) {
      case "checking":
        return "fas fa-university";
      case "savings":
        return "fas fa-piggy-bank";
      case "credit_card":
        return "fas fa-credit-card";
      default:
        return "fas fa-wallet";
    }
  };

  const getAccountColor = (type: string) => {
    switch (type) {
      case "checking":
        return "bg-blue-600";
      case "savings":
        return "bg-green-600";
      case "credit_card":
        return "bg-red-600";
      default:
        return "bg-gray-600";
    }
  };

  const formatBalance = (balance: string, type: string) => {
    const amount = parseFloat(balance);
    const isNegative = amount < 0;
    const formatted = Math.abs(amount).toLocaleString("en-US", {
      style: "currency",
      currency: "USD",
    });
    
    if (type === "credit_card") {
      return isNegative ? formatted : `-${formatted}`;
    }
    return isNegative ? `-${formatted}` : formatted;
  };

  const getBalanceColor = (balance: string, type: string) => {
    const amount = parseFloat(balance);
    if (type === "credit_card") {
      return amount < 0 ? "text-red-600" : "text-green-600";
    }
    return amount < 0 ? "text-red-600" : "text-gray-900";
  };

  return (
    <Card className="bg-white rounded-xl shadow-sm border border-gray-200">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold text-gray-900">
            Payment Sources
          </CardTitle>
          <Button variant="ghost" size="sm" data-testid="filter-accounts">
            <Filter className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {isLoading ? (
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="animate-pulse">
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-gray-300 rounded-lg"></div>
                      <div className="ml-3 space-y-1">
                        <div className="h-4 bg-gray-300 rounded w-24"></div>
                        <div className="h-3 bg-gray-300 rounded w-16"></div>
                      </div>
                    </div>
                    <div className="space-y-1">
                      <div className="h-4 bg-gray-300 rounded w-20"></div>
                      <div className="h-3 bg-gray-300 rounded w-16"></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : accounts && accounts.length > 0 ? (
            accounts.map((account: Account) => (
              <div
                key={account.id}
                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                data-testid={`payment-source-${account.id}`}
              >
                <div className="flex items-center">
                  <div className={`w-10 h-10 ${getAccountColor(account.type)} rounded-lg flex items-center justify-center`}>
                    <i className={`${getAccountIcon(account.type)} text-white text-sm`}></i>
                  </div>
                  <div className="ml-3">
                    <p className="font-medium text-gray-900" data-testid={`account-name-${account.id}`}>
                      {account.name}
                    </p>
                    <p className="text-sm text-gray-500" data-testid={`account-number-${account.id}`}>
                      ****{account.accountNumber.slice(-4)}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`font-semibold ${getBalanceColor(account.balance, account.type)}`} 
                     data-testid={`account-balance-${account.id}`}>
                    {formatBalance(account.balance, account.type)}
                  </p>
                  {account.type === "credit_card" ? (
                    <p className="text-xs text-gray-500">$5,000 limit</p>
                  ) : (
                    <p className="text-xs text-green-600">+$150 pending</p>
                  )}
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-8 text-gray-500">
              <i className="fas fa-credit-card text-4xl text-gray-300 mb-4"></i>
              <p>No payment sources yet</p>
              <p className="text-sm mt-2">Add your first account to get started</p>
            </div>
          )}
        </div>

        <Button 
          className="w-full mt-4 text-primary border-primary hover:bg-blue-50" 
          variant="outline"
          data-testid="add-account-button"
        >
          <Plus className="mr-2 h-4 w-4" />
          Add Account
        </Button>
      </CardContent>
    </Card>
  );
}

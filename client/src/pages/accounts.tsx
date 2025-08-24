import { CreditCard, Plus, Trash2, Edit } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useQuery } from "@tanstack/react-query";
import { Account } from "@shared/schema";

export default function Accounts() {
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

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <CreditCard className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-500">Loading accounts...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-gray-900" data-testid="accounts-title">
              Payment Sources
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Manage your bank accounts and payment methods
            </p>
          </div>
          <Button className="bg-primary text-white hover:bg-blue-700" data-testid="add-account-button">
            <Plus className="mr-2 h-4 w-4" />
            Add Account
          </Button>
        </div>
      </header>

      <div className="p-6 overflow-y-auto h-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {accounts && accounts.length > 0 ? (
            accounts.map((account: Account) => (
              <Card key={account.id} className="relative" data-testid={`account-card-${account.id}`}>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${getAccountColor(account.type)}`}>
                        <i className={`${getAccountIcon(account.type)} text-white text-lg`}></i>
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900" data-testid={`account-name-${account.id}`}>
                          {account.name}
                        </h3>
                        <p className="text-sm text-gray-500" data-testid={`account-number-${account.id}`}>
                          ****{account.accountNumber.slice(-4)}
                        </p>
                      </div>
                    </div>
                    <div className="flex space-x-1">
                      <Button variant="ghost" size="sm" data-testid={`edit-account-${account.id}`}>
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm" data-testid={`delete-account-${account.id}`}>
                        <Trash2 className="h-4 w-4 text-red-500" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm text-gray-500">Current Balance</p>
                      <p className={`text-2xl font-bold ${getBalanceColor(account.balance, account.type)}`} 
                         data-testid={`account-balance-${account.id}`}>
                        {formatBalance(account.balance, account.type)}
                      </p>
                    </div>
                    
                    {account.type === "credit_card" && (
                      <div className="text-xs text-gray-500">
                        <p>$5,000 credit limit</p>
                        <p>Available: ${(5000 + parseFloat(account.balance)).toLocaleString()}</p>
                      </div>
                    )}

                    <div className="pt-3 border-t border-gray-200">
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="w-full"
                        data-testid={`view-transactions-${account.id}`}
                      >
                        View Transactions
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <div className="col-span-full">
              <Card>
                <CardContent className="flex flex-col items-center justify-center py-12">
                  <CreditCard className="h-16 w-16 text-gray-300 mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">No accounts yet</h3>
                  <p className="text-gray-500 mb-6 text-center max-w-sm">
                    Add your first payment source to start tracking your finances
                  </p>
                  <Button className="bg-primary text-white hover:bg-blue-700" data-testid="add-first-account-button">
                    <Plus className="mr-2 h-4 w-4" />
                    Add Your First Account
                  </Button>
                </CardContent>
              </Card>
            </div>
          )}
        </div>

        {/* Summary Section */}
        {accounts && accounts.length > 0 && (
          <Card className="mt-8">
            <CardHeader>
              <CardTitle>Account Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <p className="text-sm text-gray-500">Total Assets</p>
                  <p className="text-2xl font-bold text-green-600" data-testid="total-assets">
                    ${accounts
                      .filter((a: Account) => a.type !== "credit_card")
                      .reduce((sum: number, a: Account) => sum + parseFloat(a.balance), 0)
                      .toLocaleString("en-US", { minimumFractionDigits: 2 })
                    }
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-gray-500">Total Debt</p>
                  <p className="text-2xl font-bold text-red-600" data-testid="total-debt">
                    ${Math.abs(accounts
                      .filter((a: Account) => a.type === "credit_card")
                      .reduce((sum: number, a: Account) => sum + parseFloat(a.balance), 0)
                    ).toLocaleString("en-US", { minimumFractionDigits: 2 })}
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-gray-500">Net Worth</p>
                  <p className="text-2xl font-bold text-gray-900" data-testid="net-worth">
                    ${accounts
                      .reduce((sum: number, a: Account) => {
                        return a.type === "credit_card" 
                          ? sum + parseFloat(a.balance)
                          : sum + parseFloat(a.balance);
                      }, 0)
                      .toLocaleString("en-US", { minimumFractionDigits: 2 })
                    }
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}

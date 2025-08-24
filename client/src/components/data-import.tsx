import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Upload, FileText, Calendar, RefreshCw } from "lucide-react";

export default function DataImport() {
  return (
    <Card className="bg-white rounded-xl shadow-sm border border-gray-200 mb-8">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold text-gray-900">
            Data Import & Management
          </CardTitle>
          <div className="flex space-x-2">
            <Button className="bg-primary text-white hover:bg-blue-700" data-testid="upload-csv-excel">
              <Upload className="mr-2 h-4 w-4" />
              Upload CSV/Excel
            </Button>
            <Button variant="outline" data-testid="sync-icloud-drive">
              <RefreshCw className="mr-2 h-4 w-4" />
              Sync iCloud Drive
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-primary transition-colors cursor-pointer"
               data-testid="expense-data-upload">
            <FileText className="h-8 w-8 text-gray-400 mx-auto mb-3" />
            <h4 className="font-medium text-gray-900 mb-2">Expense Data</h4>
            <p className="text-sm text-gray-500">Upload CSV files with transaction data</p>
            <Button variant="outline" className="mt-3" data-testid="choose-expense-file">
              Choose File
            </Button>
          </div>

          <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-primary transition-colors cursor-pointer"
               data-testid="budget-spreadsheet-upload">
            <i className="fas fa-file-excel text-3xl text-gray-400 mb-3"></i>
            <h4 className="font-medium text-gray-900 mb-2">Budget Spreadsheet</h4>
            <p className="text-sm text-gray-500">Import budget templates from Excel</p>
            <Button variant="outline" className="mt-3" data-testid="choose-budget-file">
              Choose File
            </Button>
          </div>

          <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-primary transition-colors cursor-pointer"
               data-testid="calendar-events-sync">
            <Calendar className="h-8 w-8 text-gray-400 mx-auto mb-3" />
            <h4 className="font-medium text-gray-900 mb-2">Calendar Events</h4>
            <p className="text-sm text-gray-500">Sync financial events from Calendar</p>
            <Button variant="outline" className="mt-3" data-testid="sync-calendar-now">
              Sync Now
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

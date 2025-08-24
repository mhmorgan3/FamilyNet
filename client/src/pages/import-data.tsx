import { Upload, FileText, Calendar, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

export default function ImportData() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [payFrequency, setPayFrequency] = useState("");
  const [nextPayDate, setNextPayDate] = useState("");
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const uploadMutation = useMutation({
    mutationFn: async (formData: FormData) => {
      return apiRequest("POST", "/api/upload", formData);
    },
    onSuccess: () => {
      toast({
        title: "Success",
        description: "File uploaded and processed successfully",
      });
      setSelectedFile(null);
      queryClient.invalidateQueries({ queryKey: ["/api/transactions"] });
      queryClient.invalidateQueries({ queryKey: ["/api/expenses"] });
      queryClient.invalidateQueries({ queryKey: ["/api/pay-periods"] });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to upload file",
        variant: "destructive",
      });
    },
  });

  const [fileType, setFileType] = useState("");

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>, type: string) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setFileType(type);
    }
  };

  const handleUpload = () => {
    if (!selectedFile || !fileType) return;

    const formData = new FormData();
    formData.append("file", selectedFile);
    formData.append("fileType", fileType);
    
    uploadMutation.mutate(formData);
  };

  const syncIcloudMutation = useMutation({
    mutationFn: async () => {
      return apiRequest("POST", "/api/sync-icloud-calendar");
    },
    onSuccess: (data: any) => {
      toast({
        title: "iCloud Sync Complete",
        description: data.message || "Calendar events synced successfully",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/calendar-events"] });
    },
    onError: () => {
      toast({
        title: "Sync Failed",
        description: "Could not sync with iCloud Calendar",
        variant: "destructive",
      });
    },
  });

  return (
    <div className="flex flex-col h-full">
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-gray-900" data-testid="import-title">
              Data Import & Management
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Import financial data and configure your settings
            </p>
          </div>
          <div className="flex space-x-2">
            <Button className="bg-primary text-white hover:bg-blue-700" data-testid="upload-csv-button">
              <Upload className="mr-2 h-4 w-4" />
              Upload CSV/Excel
            </Button>
            <Button variant="outline" data-testid="sync-icloud-button">
              <i className="fas fa-sync mr-2"></i>
              Sync iCloud Drive
            </Button>
          </div>
        </div>
      </header>

      <div className="p-6 overflow-y-auto h-full">
        {/* File Upload Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="border-2 border-dashed border-gray-300 hover:border-primary transition-colors cursor-pointer">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                <FileText className="h-6 w-6 text-blue-600" />
              </div>
              <h4 className="font-medium text-gray-900 mb-2">Expense Data</h4>
              <p className="text-sm text-gray-500 mb-3">
                Upload CSV files with transaction data
              </p>
              <input
                type="file"
                accept=".csv,.xlsx,.xls"
                onChange={(e) => handleFileSelect(e, "expenses")}
                className="hidden"
                id="expense-upload"
                data-testid="expense-file-input"
              />
              <label htmlFor="expense-upload">
                <Button variant="outline" className="cursor-pointer" data-testid="choose-expense-file">
                  Choose File
                </Button>
              </label>
            </CardContent>
          </Card>

          <Card className="border-2 border-dashed border-gray-300 hover:border-primary transition-colors cursor-pointer">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                <i className="fas fa-file-excel text-green-600 text-xl"></i>
              </div>
              <h4 className="font-medium text-gray-900 mb-2">Pay Period Data</h4>
              <p className="text-sm text-gray-500 mb-3">
                Import pay schedule from CSV/Excel
              </p>
              <input
                type="file"
                accept=".xlsx,.xls"
                onChange={(e) => handleFileSelect(e, "payperiods")}
                className="hidden"
                id="budget-upload"
                data-testid="budget-file-input"
              />
              <label htmlFor="budget-upload">
                <Button variant="outline" className="cursor-pointer" data-testid="choose-budget-file">
                  Choose File
                </Button>
              </label>
            </CardContent>
          </Card>

          <Card className="border-2 border-dashed border-gray-300 hover:border-primary transition-colors cursor-pointer">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                <Calendar className="h-6 w-6 text-purple-600" />
              </div>
              <h4 className="font-medium text-gray-900 mb-2">Calendar Events</h4>
              <p className="text-sm text-gray-500 mb-3">
                Sync financial events from Calendar
              </p>
              <Button 
                variant="outline" 
                data-testid="sync-calendar-button"
                onClick={() => syncIcloudMutation.mutate()}
                disabled={syncIcloudMutation.isPending}
              >
                {syncIcloudMutation.isPending ? "Syncing..." : "Sync Now"}
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Selected File Preview */}
        {selectedFile && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Selected File</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <div className="flex items-center">
                  <FileText className="h-8 w-8 text-blue-600 mr-3" />
                  <div>
                    <p className="font-medium text-gray-900" data-testid="selected-file-name">
                      {selectedFile.name}
                    </p>
                    <p className="text-sm text-gray-500">
                      {(selectedFile.size / 1024).toFixed(1)} KB
                    </p>
                  </div>
                </div>
                <Button 
                  onClick={handleUpload}
                  disabled={uploadMutation.isPending}
                  data-testid="upload-file-button"
                >
                  {uploadMutation.isPending ? "Uploading..." : "Upload"}
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Pay Period Configuration */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Settings className="mr-2 h-5 w-5" />
              Pay Period Configuration
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-start">
                <i className="fas fa-info-circle text-primary mt-0.5 mr-3"></i>
                <div className="flex-1">
                  <h5 className="font-medium text-gray-900 mb-1">
                    Configure your pay schedule for accurate projections
                  </h5>
                  <p className="text-sm text-gray-600 mb-4">
                    Set up your pay frequency and dates to get better financial projections
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="pay-frequency" className="text-sm font-medium text-gray-700">
                        Pay Frequency
                      </Label>
                      <Select value={payFrequency} onValueChange={setPayFrequency}>
                        <SelectTrigger data-testid="pay-frequency-select">
                          <SelectValue placeholder="Select frequency" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="bi-weekly">Bi-weekly</SelectItem>
                          <SelectItem value="monthly">Monthly</SelectItem>
                          <SelectItem value="weekly">Weekly</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="next-pay-date" className="text-sm font-medium text-gray-700">
                        Next Pay Date
                      </Label>
                      <Input
                        id="next-pay-date"
                        type="date"
                        value={nextPayDate}
                        onChange={(e) => setNextPayDate(e.target.value)}
                        data-testid="next-pay-date-input"
                      />
                    </div>
                  </div>
                  <div className="mt-4">
                    <Button 
                      variant="outline" 
                      disabled={!payFrequency || !nextPayDate}
                      data-testid="save-pay-config-button"
                    >
                      Save Configuration
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Import History */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Imports</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center mr-3">
                    <i className="fas fa-check text-green-600 text-sm"></i>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Bank_Statement_Feb.csv</p>
                    <p className="text-sm text-gray-500">Imported 45 transactions</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-900">Feb 28, 2024</p>
                  <p className="text-xs text-gray-500">2:30 PM</p>
                </div>
              </div>

              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center mr-3">
                    <i className="fas fa-check text-green-600 text-sm"></i>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Budget_Template.xlsx</p>
                    <p className="text-sm text-gray-500">Updated budget categories</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-900">Feb 25, 2024</p>
                  <p className="text-xs text-gray-500">10:15 AM</p>
                </div>
              </div>

              <div className="text-center py-4 text-gray-500">
                <p className="text-sm">No recent imports</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

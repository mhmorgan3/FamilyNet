import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FileText, Upload, Calendar, DollarSign } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

interface FileBrowserProps {
  onFileUploaded?: () => void;
}

export default function FileBrowser({ onFileUploaded }: FileBrowserProps) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [fileType, setFileType] = useState<string>("expenses");
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const uploadMutation = useMutation({
    mutationFn: async (formData: FormData) => {
      return apiRequest("POST", "/api/upload", formData);
    },
    onSuccess: (data: any) => {
      toast({
        title: "Upload Complete",
        description: data.message || "File uploaded successfully",
      });
      setSelectedFile(null);
      queryClient.invalidateQueries({ queryKey: ["/api/expenses"] });
      queryClient.invalidateQueries({ queryKey: ["/api/pay-periods"] });
      queryClient.invalidateQueries({ queryKey: ["/api/transactions"] });
      onFileUploaded?.();
    },
    onError: () => {
      toast({
        title: "Upload Failed",
        description: "Could not process the uploaded file",
        variant: "destructive",
      });
    },
  });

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
      onFileUploaded?.();
    },
    onError: () => {
      toast({
        title: "Sync Failed",
        description: "Could not sync with iCloud Calendar",
        variant: "destructive",
      });
    },
  });

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedFile(file);
    }
  };

  const handleUpload = () => {
    if (!selectedFile) return;

    const formData = new FormData();
    formData.append("file", selectedFile);
    formData.append("fileType", fileType);
    
    uploadMutation.mutate(formData);
  };

  const fileTypeOptions = [
    {
      key: "expenses",
      title: "Expense Data",
      description: "CSV with columns: description, amount, dueDate, paymentSource, category",
      icon: DollarSign,
      color: "text-red-600",
      bgColor: "bg-red-50"
    },
    {
      key: "payperiods",
      title: "Pay Periods",
      description: "CSV with columns: frequency, amount, nextPayDate",
      icon: Calendar,
      color: "text-green-600",
      bgColor: "bg-green-50"
    },
    {
      key: "transactions",
      title: "Transactions",
      description: "CSV with columns: date, description, amount, category, accountId",
      icon: FileText,
      color: "text-blue-600",
      bgColor: "bg-blue-50"
    }
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center">
          <Upload className="mr-2 h-5 w-5" />
          Data Import & iCloud Sync
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs value={fileType} onValueChange={setFileType}>
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="expenses">Expenses</TabsTrigger>
            <TabsTrigger value="payperiods">Pay Periods</TabsTrigger>
            <TabsTrigger value="transactions">Transactions</TabsTrigger>
          </TabsList>
          
          {fileTypeOptions.map((option) => (
            <TabsContent key={option.key} value={option.key} className="mt-4">
              <Card className={`border-2 border-dashed ${option.bgColor} border-gray-300 hover:border-primary transition-colors`}>
                <CardContent className="p-6 text-center">
                  <div className={`w-12 h-12 ${option.bgColor} rounded-lg flex items-center justify-center mx-auto mb-3`}>
                    <option.icon className={`h-6 w-6 ${option.color}`} />
                  </div>
                  <h4 className="font-medium text-gray-900 mb-2">{option.title}</h4>
                  <p className="text-sm text-gray-500 mb-4">{option.description}</p>
                  
                  <input
                    type="file"
                    accept=".csv,.xlsx,.xls"
                    onChange={handleFileSelect}
                    className="hidden"
                    id={`file-upload-${option.key}`}
                    data-testid={`file-input-${option.key}`}
                  />
                  
                  <Label htmlFor={`file-upload-${option.key}`}>
                    <Button variant="outline" className="cursor-pointer" data-testid={`choose-file-${option.key}`}>
                      <FileText className="mr-2 h-4 w-4" />
                      Choose File
                    </Button>
                  </Label>
                </CardContent>
              </Card>
            </TabsContent>
          ))}
        </Tabs>

        {/* Selected File Preview */}
        {selectedFile && (
          <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <FileText className="h-8 w-8 text-blue-600 mr-3" />
                <div>
                  <p className="font-medium text-gray-900" data-testid="selected-file-name">
                    {selectedFile.name}
                  </p>
                  <p className="text-sm text-gray-500">
                    {(selectedFile.size / 1024).toFixed(1)} KB • {fileType}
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
          </div>
        )}

        {/* iCloud Calendar Sync */}
        <div className="mt-6 p-4 bg-purple-50 border border-purple-200 rounded-lg">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <Calendar className="h-8 w-8 text-purple-600 mr-3" />
              <div>
                <p className="font-medium text-gray-900">iCloud Calendar Sync</p>
                <p className="text-sm text-gray-500">
                  Import financial events from your iCloud calendar
                </p>
              </div>
            </div>
            <Button 
              variant="outline"
              onClick={() => syncIcloudMutation.mutate()}
              disabled={syncIcloudMutation.isPending}
              data-testid="sync-icloud-calendar-button"
            >
              {syncIcloudMutation.isPending ? "Syncing..." : "Sync iCloud"}
            </Button>
          </div>
        </div>

        {/* File Format Examples */}
        <div className="mt-6">
          <h5 className="font-medium text-gray-900 mb-3">Expected File Formats</h5>
          <div className="space-y-2 text-sm">
            <div className="p-2 bg-gray-50 rounded border">
              <strong>Expenses CSV:</strong> description, amount, dueDate, paymentSource, category
              <br />
              <span className="text-gray-500">Example: "Mortgage Payment, 2450.00, 2024-03-01, checking, Housing"</span>
            </div>
            <div className="p-2 bg-gray-50 rounded border">
              <strong>Pay Periods CSV:</strong> frequency, amount, nextPayDate
              <br />
              <span className="text-gray-500">Example: "bi-weekly, 4250.00, 2024-03-15"</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
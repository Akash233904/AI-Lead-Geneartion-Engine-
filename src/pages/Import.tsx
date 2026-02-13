import { useState, useCallback } from "react";
import { MainLayout } from "@/components/layout/MainLayout";
import { Header } from "@/components/layout/Header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";
import { useLeads } from "@/hooks/useLeads";
import { cn } from "@/lib/utils";
import {
  sampleDatasets,
  importDataset,
} from "@/services/dataIntegrationService";
import {
  Upload,
  FileText,
  CheckCircle2,
  AlertCircle,
  Download,
  Sparkles,
  X,
  FileSpreadsheet,
} from "lucide-react";

export default function Import() {
  const { importLeads, scoreAllLeads } = useLeads();
  const { toast } = useToast();

  const [isDragging, setIsDragging] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [importing, setImporting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [importResult, setImportResult] = useState<{
    success: boolean;
    count: number;
  } | null>(null);
  const [kaggleDataset, setKaggleDataset] = useState<string>("");
  const [fetchingKaggle, setFetchingKaggle] = useState(false);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      const droppedFile = e.dataTransfer.files[0];
      if (
        droppedFile &&
        (droppedFile.type === "text/csv" || droppedFile.name.endsWith(".json"))
      ) {
        setFile(droppedFile);
        setImportResult(null);
      } else {
        toast({
          title: "Invalid file type",
          description: "Please upload a CSV or JSON file",
          variant: "destructive",
        });
      }
    },
    [toast],
  );

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      setImportResult(null);
    }
  };

  const processFile = async () => {
    if (!file) return;

    setImporting(true);
    setProgress(0);

    try {
      // Read file content
      const text = await file.text();
      setProgress(20);

      let rawData: any[] = [];

      // Parse based on file type
      if (file.name.endsWith(".csv")) {
        const { parseCSV } = await import("@/services/dataIntegrationService");
        rawData = parseCSV(text);
      } else if (file.name.endsWith(".json")) {
        const { parseJSON } = await import("@/services/dataIntegrationService");
        rawData = parseJSON(text);
      }

      setProgress(50);

      if (rawData.length === 0) {
        throw new Error("No data found in file");
      }

      // Convert to leads using data integration service
      const { importDataset } =
        await import("@/services/dataIntegrationService");
      const leadsToImport = importDataset(rawData);

      setProgress(80);

      // Import the leads
      const count = importLeads(leadsToImport);

      setProgress(100);

      setImportResult({ success: true, count });
      toast({
        title: "Import Successful",
        description: `${count} leads have been imported from ${file.name}`,
      });
    } catch (error) {
      console.error("Import error:", error);
      setImportResult({ success: false, count: 0 });
      toast({
        title: "Import Failed",
        description:
          error instanceof Error
            ? error.message
            : "There was an error processing your file",
        variant: "destructive",
      });
    } finally {
      setImporting(false);
    }
  };

  const downloadTemplate = () => {
    const template = `name,email,phone,company,industry,job_title,company_size,location
John Doe,john@example.com,+1 555-123-4567,Acme Corp,Technology,CEO,51-200,New York NY
Jane Smith,jane@example.com,+1 555-987-6543,Tech Inc,Healthcare,CTO,201-500,San Francisco CA`;

    const blob = new Blob([template], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "lead_import_template.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  const importSampleData = async () => {
    setImporting(true);
    setProgress(0);

    try {
      // Import sample dataset
      const leadsToImport = importDataset(sampleDatasets.crm_leads);
      setProgress(50);
      const count = importLeads(leadsToImport);
      setProgress(100);

      setImportResult({ success: true, count });
      toast({
        title: "Sample Data Imported",
        description: `${count} sample leads have been imported successfully`,
      });
    } catch (error) {
      console.error("Sample import error:", error);
      toast({
        title: "Import Failed",
        description: "Failed to import sample data",
        variant: "destructive",
      });
    } finally {
      setImporting(false);
    }
  };

  const importKaggleDataset = async () => {
    if (!kaggleDataset) return;

    setFetchingKaggle(true);
    setProgress(0);

    try {
      // Fetch dataset from Kaggle
      const { fetchKaggleDataset } =
        await import("@/services/dataIntegrationService");
      const dataset = await fetchKaggleDataset(kaggleDataset);
      setProgress(30);

      // Convert to leads
      const leadsToImport = importDataset(dataset);
      setProgress(70);

      // Import the leads
      const count = importLeads(leadsToImport);
      setProgress(100);

      setImportResult({ success: true, count });
      toast({
        title: "Kaggle Dataset Imported",
        description: `${count} leads have been imported from ${kaggleDataset}`,
      });
    } catch (error) {
      console.error("Kaggle import error:", error);
      setImportResult({ success: false, count: 0 });
      toast({
        title: "Import Failed",
        description:
          error instanceof Error
            ? error.message
            : "Failed to import from Kaggle",
        variant: "destructive",
      });
    } finally {
      setFetchingKaggle(false);
    }
  };

  return (
    <MainLayout>
      <Header
        title="Import Leads"
        subtitle="Upload CSV or JSON files to import leads in bulk"
      />
      <div className="p-6 max-w-4xl mx-auto space-y-6">
        {/* Upload Area */}
        <Card>
          <CardHeader>
            <CardTitle>Upload File</CardTitle>
            <CardDescription>
              Drag and drop your file or click to browse. Supports CSV and JSON
              formats.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Drop Zone */}
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              className={cn(
                "relative border-2 border-dashed rounded-xl p-12 text-center transition-all",
                isDragging
                  ? "border-primary bg-primary/5 scale-[1.02]"
                  : "border-border hover:border-primary/50 hover:bg-muted/50",
                file && "border-success bg-success/5",
              )}
            >
              <input
                type="file"
                accept=".csv,.json"
                onChange={handleFileSelect}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />

              {file ? (
                <div className="space-y-4">
                  <div className="h-16 w-16 mx-auto rounded-full bg-success/10 flex items-center justify-center">
                    <FileSpreadsheet className="h-8 w-8 text-success" />
                  </div>
                  <div>
                    <p className="font-medium text-lg">{file.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {(file.size / 1024).toFixed(2)} KB
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      setFile(null);
                      setImportResult(null);
                    }}
                    className="gap-2"
                  >
                    <X className="h-4 w-4" />
                    Remove
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="h-16 w-16 mx-auto rounded-full bg-muted flex items-center justify-center">
                    <Upload className="h-8 w-8 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="font-medium text-lg">Drop your file here</p>
                    <p className="text-sm text-muted-foreground">
                      or click to browse your computer
                    </p>
                  </div>
                  <div className="flex items-center justify-center gap-2">
                    <Badge variant="outline">CSV</Badge>
                    <Badge variant="outline">JSON</Badge>
                  </div>
                </div>
              )}
            </div>

            {/* Progress */}
            {importing && (
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span>Processing...</span>
                  <span>{progress}%</span>
                </div>
                <Progress value={progress} className="h-2" />
              </div>
            )}

            {/* Result */}
            {importResult && (
              <div
                className={cn(
                  "flex items-center gap-3 p-4 rounded-lg",
                  importResult.success
                    ? "bg-success/10 text-success"
                    : "bg-destructive/10 text-destructive",
                )}
              >
                {importResult.success ? (
                  <CheckCircle2 className="h-5 w-5" />
                ) : (
                  <AlertCircle className="h-5 w-5" />
                )}
                <span className="font-medium">
                  {importResult.success
                    ? `Successfully imported ${importResult.count} leads`
                    : "Import failed. Please check your file format."}
                </span>
              </div>
            )}

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                onClick={processFile}
                disabled={!file || importing}
                className="flex-1 gap-2"
              >
                <Upload className="h-4 w-4" />
                Import Leads
              </Button>
              {importResult?.success && (
                <Button
                  variant="secondary"
                  onClick={scoreAllLeads}
                  className="flex-1 gap-2"
                >
                  <Sparkles className="h-4 w-4" />
                  Score Imported Leads
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Quick Start: Sample Data */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Start with Sample Data</CardTitle>
            <CardDescription>
              Import sample leads to test the platform immediately
            </CardDescription>
          </CardHeader>
          <CardContent className="flex gap-3">
            <Button
              variant="outline"
              onClick={importSampleData}
              disabled={importing}
              className="gap-2"
            >
              <Sparkles className="h-4 w-4" />
              Import Sample Leads
            </Button>
            <Button
              variant="outline"
              onClick={downloadTemplate}
              className="gap-2"
            >
              <Download className="h-4 w-4" />
              Download CSV Template
            </Button>
          </CardContent>
        </Card>

        {/* Kaggle Dataset Integration */}
        <Card>
          <CardHeader>
            <CardTitle>Import from Kaggle Datasets</CardTitle>
            <CardDescription>
              Fetch real-time product datasets from Kaggle and convert them to
              leads
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="kaggle-select">Select Dataset</Label>
              <select
                id="kaggle-select"
                value={kaggleDataset}
                onChange={(e) => setKaggleDataset(e.target.value)}
                className="w-full px-3 py-2 border border-input bg-background rounded-md"
              >
                <option value="">Choose a dataset...</option>
                <option value="amazon_products">Amazon Products Dataset</option>
                <option value="flipkart_products">
                  Flipkart Products Dataset
                </option>
                <option value="crm_leads">CRM Leads Dataset</option>
              </select>
            </div>

            {/* Progress for Kaggle */}
            {fetchingKaggle && (
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span>Fetching from Kaggle...</span>
                  <span>{progress}%</span>
                </div>
                <Progress value={progress} className="h-2" />
              </div>
            )}

            <Button
              onClick={importKaggleDataset}
              disabled={!kaggleDataset || fetchingKaggle}
              className="w-full gap-2"
            >
              <Download className="h-4 w-4" />
              Import from Kaggle
            </Button>
          </CardContent>
        </Card>

        {/* File Format Guide */}
        <Card>
          <CardHeader>
            <CardTitle>File Format Guide</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <h4 className="font-medium flex items-center gap-2">
                  <FileText className="h-4 w-4" />
                  CSV Format
                </h4>
                <p className="text-sm text-muted-foreground">
                  Include headers in the first row. Required fields: name,
                  email. Optional: phone, company, industry, job_title,
                  company_size, location.
                </p>
              </div>
              <div className="space-y-2">
                <h4 className="font-medium flex items-center gap-2">
                  <FileText className="h-4 w-4" />
                  JSON Format
                </h4>
                <p className="text-sm text-muted-foreground">
                  Array of objects with lead data. Each object should have name
                  and email at minimum. Nested objects supported for
                  demographics and engagement.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
}

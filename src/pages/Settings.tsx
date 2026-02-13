import { useState } from 'react';
import { MainLayout } from '@/components/layout/MainLayout';
import { Header } from '@/components/layout/Header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';
import { Slider } from '@/components/ui/slider';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { useLeads } from '@/hooks/useLeads';
import { cn } from '@/lib/utils';
import {
  Sparkles,
  Bell,
  Shield,
  Database,
  Palette,
  Download,
  Trash2,
  Save,
  Plus,
  CheckCircle2,
  Package,
} from 'lucide-react';

export default function Settings() {
  const { toast } = useToast();
  const { addLead, stats, resetAllData } = useLeads();
  const [scoreThreshold, setScoreThreshold] = useState([70]);
  const [autoScore, setAutoScore] = useState(true);
  const [notifications, setNotifications] = useState({
    highScoreLead: true,
    weeklyReport: true,
    importComplete: true,
  });
  const [testResult, setTestResult] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSave = () => {
    toast({
      title: 'Settings Saved',
      description: 'Your preferences have been updated',
    });
  };

  const handleExport = () => {
    const data = localStorage.getItem('ai-lead-gen-leads');
    if (data) {
      const blob = new Blob([data], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'leads_export.json';
      a.click();
      URL.revokeObjectURL(url);
      toast({
        title: 'Export Complete',
        description: 'Your leads have been exported',
      });
    }
  };

  const handleClearData = () => {
    resetAllData();
  };

  const handleTestAddData = async () => {
    try {
      // Test adding a sample product/lead data
      const testLead = await addLead({
        name: `Test Product Lead ${Date.now()}`,
        email: `test${Date.now()}@example.com`,
        phone: '+1 (555) 123-4567',
        company: 'Test Corp',
        demographics: {
          industry: 'Technology',
          companySize: '51-200',
          location: 'San Francisco, CA',
          jobTitle: 'Product Manager',
        },
        interactions: [{
          type: 'page_view',
          timestamp: new Date().toISOString(),
          details: 'Viewed product page',
        }],
        engagement: {
          emailOpens: 5,
          linkClicks: 3,
          pageViews: 12,
          formSubmissions: 1,
          lastActive: new Date().toISOString(),
          sessionDuration: 180,
        },
        status: 'new',
        score: 0,
        insights: [],
        suggestions: [],
        source: 'Settings Test',
      });

      setTestResult('success');
      toast({
        title: '✅ Data Test Successful!',
        description: `Added test lead: ${testLead.name}`,
      });

      // Reset after 3 seconds
      setTimeout(() => setTestResult('idle'), 3000);
    } catch (error) {
      setTestResult('error');
      toast({
        title: 'Test Failed',
        description: 'There was an error adding test data',
        variant: 'destructive',
      });
    }
  };

  return (
    <MainLayout>
      <Header
        title="Settings"
        subtitle="Configure your lead generation preferences"
      />
      <div className="p-6 max-w-4xl mx-auto space-y-6">
        {/* AI Scoring Settings */}
        <Card className="card-hover overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-accent/10 to-transparent rounded-bl-full" />
          <CardHeader>
            <div className="flex items-center gap-2">
              <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-accent to-primary flex items-center justify-center shadow-lg">
                <Sparkles className="h-5 w-5 text-white" />
              </div>
              <div>
                <CardTitle>AI Scoring Configuration</CardTitle>
                <CardDescription>
                  Customize how the AI analyzes and scores your leads
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Auto-Score New Leads</Label>
                <p className="text-sm text-muted-foreground">
                  Automatically analyze leads when they're imported
                </p>
              </div>
              <Switch checked={autoScore} onCheckedChange={setAutoScore} />
            </div>
            <Separator />
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label>High Potential Threshold</Label>
                <Badge variant="outline">{scoreThreshold[0]}</Badge>
              </div>
              <Slider
                value={scoreThreshold}
                onValueChange={setScoreThreshold}
                min={50}
                max={90}
                step={5}
                className="py-4"
              />
              <p className="text-sm text-muted-foreground">
                Leads with scores above this threshold will be marked as high potential
              </p>
            </div>
            <Separator />
            <div className="space-y-2">
              <Label>AI Model</Label>
              <Select defaultValue="gemini">
                <SelectTrigger>
                  <SelectValue placeholder="Select model" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="gemini">Gemini 1.5 Flash (Default)</SelectItem>
                  <SelectItem value="gemini-pro">Gemini Pro</SelectItem>
                  <SelectItem value="custom">Custom Model</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Test Data Section */}
        <Card className="border-dashed border-2 border-primary/30 bg-gradient-to-br from-primary/5 to-accent/5">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Package className="h-5 w-5 text-primary" />
              <CardTitle>Test Data Operations</CardTitle>
            </div>
            <CardDescription>
              Verify that adding products/leads data works correctly
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-4 rounded-xl bg-muted/50">
              <div>
                <p className="font-medium">Current Data Status</p>
                <p className="text-sm text-muted-foreground">
                  {stats.totalLeads} leads in database
                </p>
              </div>
              <Badge variant="secondary" className="text-lg px-4 py-1">
                {stats.totalLeads}
              </Badge>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                onClick={handleTestAddData}
                className={cn(
                  "gap-2 flex-1 transition-all duration-300",
                  testResult === 'success' && "bg-success hover:bg-success"
                )}
              >
                {testResult === 'success' ? (
                  <>
                    <CheckCircle2 className="h-4 w-4" />
                    Data Added Successfully!
                  </>
                ) : (
                  <>
                    <Plus className="h-4 w-4" />
                    Add Test Product Data
                  </>
                )}
              </Button>
            </div>

            {testResult === 'success' && (
              <div className="flex items-center gap-2 p-3 rounded-lg bg-success/10 text-success animate-in slide-in-from-bottom-2">
                <CheckCircle2 className="h-5 w-5" />
                <span className="text-sm font-medium">
                  Test data was added successfully! Check the Leads page to see it.
                </span>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Notification Settings */}
        <Card className="card-hover">
          <CardHeader>
            <div className="flex items-center gap-2">
              <div className="h-9 w-9 rounded-xl bg-primary/10 flex items-center justify-center">
                <Bell className="h-5 w-5 text-primary" />
              </div>
              <div>
                <CardTitle>Notifications</CardTitle>
                <CardDescription>
                  Choose what updates you want to receive
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors">
              <div className="space-y-0.5">
                <Label>High-Score Lead Alerts</Label>
                <p className="text-sm text-muted-foreground">
                  Get notified when a lead scores above threshold
                </p>
              </div>
              <Switch
                checked={notifications.highScoreLead}
                onCheckedChange={(checked) =>
                  setNotifications({ ...notifications, highScoreLead: checked })
                }
              />
            </div>
            <Separator />
            <div className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors">
              <div className="space-y-0.5">
                <Label>Weekly Performance Report</Label>
                <p className="text-sm text-muted-foreground">
                  Receive a summary of your lead generation performance
                </p>
              </div>
              <Switch
                checked={notifications.weeklyReport}
                onCheckedChange={(checked) =>
                  setNotifications({ ...notifications, weeklyReport: checked })
                }
              />
            </div>
            <Separator />
            <div className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors">
              <div className="space-y-0.5">
                <Label>Import Completion</Label>
                <p className="text-sm text-muted-foreground">
                  Notify when bulk imports finish processing
                </p>
              </div>
              <Switch
                checked={notifications.importComplete}
                onCheckedChange={(checked) =>
                  setNotifications({ ...notifications, importComplete: checked })
                }
              />
            </div>
          </CardContent>
        </Card>

        {/* Data Management */}
        <Card className="card-hover">
          <CardHeader>
            <div className="flex items-center gap-2">
              <div className="h-9 w-9 rounded-xl bg-secondary/10 flex items-center justify-center">
                <Database className="h-5 w-5 text-secondary" />
              </div>
              <div>
                <CardTitle>Data Management</CardTitle>
                <CardDescription>
                  Export or manage your lead data
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-col sm:flex-row gap-3">
              <Button variant="outline" onClick={handleExport} className="gap-2 hover:bg-secondary/10 hover:text-secondary hover:border-secondary">
                <Download className="h-4 w-4" />
                Export All Leads (JSON)
              </Button>
              <Button
                variant="outline"
                onClick={handleClearData}
                className="gap-2 text-destructive hover:text-destructive hover:bg-destructive/10 hover:border-destructive"
              >
                <Trash2 className="h-4 w-4" />
                Clear All Data
              </Button>
            </div>
            <p className="text-sm text-muted-foreground">
              Data is stored locally in your browser. Export regularly to prevent data loss.
            </p>
          </CardContent>
        </Card>

        {/* Save Button */}
        <div className="flex justify-end">
          <Button onClick={handleSave} className="gap-2 px-6 bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 shadow-lg">
            <Save className="h-4 w-4" />
            Save Settings
          </Button>
        </div>
      </div>
    </MainLayout>
  );
}

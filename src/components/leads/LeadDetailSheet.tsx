import { Lead, LeadStatus } from '@/types/lead';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { ScoreBadge } from './ScoreBadge';
import { StatusBadge } from './StatusBadge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import {
  Mail,
  Phone,
  Building2,
  Globe,
  MapPin,
  Briefcase,
  Users,
  Sparkles,
  Lightbulb,
  Target,
  Clock,
  MousePointer,
  FileText,
  Eye,
  Loader2,
} from 'lucide-react';
import { useState } from 'react';

interface LeadDetailSheetProps {
  lead: Lead | null;
  open: boolean;
  onClose: () => void;
  onScore: (id: string) => Promise<void>;
  onUpdateStatus: (id: string, status: LeadStatus) => void;
}

function getInitials(name: string) {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

export function LeadDetailSheet({
  lead,
  open,
  onClose,
  onScore,
  onUpdateStatus,
}: LeadDetailSheetProps) {
  const [isScoring, setIsScoring] = useState(false);

  const handleScore = async () => {
    if (!lead) return;
    setIsScoring(true);
    try {
      await onScore(lead.id);
    } finally {
      setIsScoring(false);
    }
  };

  if (!lead) return null;

  return (
    <Sheet open={open} onOpenChange={() => onClose()}>
      <SheetContent className="w-full sm:max-w-xl overflow-y-auto">
        <SheetHeader className="space-y-4">
          <div className="flex items-start gap-4">
            <Avatar className="h-16 w-16">
              <AvatarFallback className="bg-primary/10 text-primary text-xl font-semibold">
                {getInitials(lead.name)}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 space-y-1">
              <SheetTitle className="text-xl">{lead.name}</SheetTitle>
              <div className="flex items-center gap-2">
                <StatusBadge status={lead.status} />
                <ScoreBadge score={lead.score} showLabel />
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex gap-2" >
            <Button
              variant="default"
              className="flex-1 gap-2"
              onClick={handleScore}
              disabled={isScoring}
            >
              {isScoring ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Sparkles className="h-4 w-4" />
              )}
              {isScoring ? "Scoring..." : "AI Score"}
            </Button>
            <Button variant="outline" className="flex-1">
              <Mail className="h-4 w-4 mr-2" />
              Email
            </Button>
          </div>
        </SheetHeader >

        <div className="mt-6 space-y-6">
          {/* Contact Info */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">Contact Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-3 text-sm">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <a href={`mailto:${lead.email}`} className="text-accent hover:underline">
                  {lead.email}
                </a>
              </div>
              {lead.phone && (
                <div className="flex items-center gap-3 text-sm">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <a href={`tel:${lead.phone}`} className="hover:underline">
                    {lead.phone}
                  </a>
                </div>
              )}
              {lead.company && (
                <div className="flex items-center gap-3 text-sm">
                  <Building2 className="h-4 w-4 text-muted-foreground" />
                  <span>{lead.company}</span>
                </div>
              )}
              {lead.website && (
                <div className="flex items-center gap-3 text-sm">
                  <Globe className="h-4 w-4 text-muted-foreground" />
                  <a
                    href={lead.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent hover:underline"
                  >
                    {lead.website}
                  </a>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Demographics */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">Demographics</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-4">
              {lead.demographics.location && (
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <MapPin className="h-3 w-3" />
                    Location
                  </div>
                  <p className="text-sm font-medium">{lead.demographics.location}</p>
                </div>
              )}
              {lead.demographics.industry && (
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Briefcase className="h-3 w-3" />
                    Industry
                  </div>
                  <p className="text-sm font-medium">{lead.demographics.industry}</p>
                </div>
              )}
              {lead.demographics.jobTitle && (
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Briefcase className="h-3 w-3" />
                    Job Title
                  </div>
                  <p className="text-sm font-medium">{lead.demographics.jobTitle}</p>
                </div>
              )}
              {lead.demographics.companySize && (
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Users className="h-3 w-3" />
                    Company Size
                  </div>
                  <p className="text-sm font-medium">{lead.demographics.companySize} employees</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Engagement Metrics */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">Engagement Metrics</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-3 gap-4">
              <div className="text-center p-3 rounded-lg bg-muted/50">
                <Eye className="h-4 w-4 mx-auto mb-1 text-muted-foreground" />
                <p className="text-2xl font-bold">{lead.engagement.pageViews}</p>
                <p className="text-xs text-muted-foreground">Page Views</p>
              </div>
              <div className="text-center p-3 rounded-lg bg-muted/50">
                <MousePointer className="h-4 w-4 mx-auto mb-1 text-muted-foreground" />
                <p className="text-2xl font-bold">{lead.engagement.linkClicks}</p>
                <p className="text-xs text-muted-foreground">Clicks</p>
              </div>
              <div className="text-center p-3 rounded-lg bg-muted/50">
                <FileText className="h-4 w-4 mx-auto mb-1 text-muted-foreground" />
                <p className="text-2xl font-bold">{lead.engagement.formSubmissions}</p>
                <p className="text-xs text-muted-foreground">Forms</p>
              </div>
            </CardContent>
          </Card>

          {/* AI Insights */}
          {lead.insights.length > 0 && (
            <Card className="border-accent/30 bg-accent/5">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <Lightbulb className="h-4 w-4 text-accent" />
                  AI Insights
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {lead.insights.map((insight, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm">
                      <span className="h-1.5 w-1.5 rounded-full bg-accent mt-2 shrink-0" />
                      {insight}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          )}

          {/* AI Suggestions */}
          {lead.suggestions.length > 0 && (
            <Card className="border-secondary/30 bg-secondary/5">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <Target className="h-4 w-4 text-secondary" />
                  Recommended Actions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {lead.suggestions.map((suggestion, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm">
                      <span className="h-1.5 w-1.5 rounded-full bg-secondary mt-2 shrink-0" />
                      {suggestion}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          )}

          {/* Update Status */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">Update Status</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {(['new', 'contacted', 'qualified', 'converted', 'archived'] as LeadStatus[]).map(
                  (status) => (
                    <Button
                      key={status}
                      variant={lead.status === status ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => onUpdateStatus(lead.id, status)}
                      className="capitalize"
                    >
                      {status}
                    </Button>
                  )
                )}
              </div>
            </CardContent>
          </Card>

          {/* Metadata */}
          <div className="flex items-center justify-between text-xs text-muted-foreground pt-4 border-t">
            <div className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              Created {format(new Date(lead.createdAt), 'MMM d, yyyy')}
            </div>
            {lead.scoredAt && (
              <div className="flex items-center gap-1">
                <Sparkles className="h-3 w-3" />
                Scored {format(new Date(lead.scoredAt), 'MMM d, yyyy')}
              </div>
            )}
          </div>
        </div>
      </SheetContent >
    </Sheet >
  );
}

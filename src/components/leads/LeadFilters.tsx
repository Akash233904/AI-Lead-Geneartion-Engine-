import { LeadFilters as LeadFiltersType, LeadStatus } from '@/types/lead';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Label } from '@/components/ui/label';
import { Search, X, Filter } from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';

interface LeadFiltersProps {
  filters: LeadFiltersType;
  onFiltersChange: (filters: LeadFiltersType) => void;
  sources: string[];
}

const statuses: Array<{ value: LeadStatus | 'all' | 'Hot' | 'Warm' | 'Cold'; label: string }> = [
  { value: 'all', label: 'All Statuses' },
  { value: 'Hot', label: 'Hot Leads' },
  { value: 'Warm', label: 'Warm Leads' },
  { value: 'Cold', label: 'Cold Leads' },
  { value: 'new', label: 'New' },
  { value: 'contacted', label: 'Contacted' },
  { value: 'qualified', label: 'Qualified' },
  { value: 'converted', label: 'Converted' },
  { value: 'archived', label: 'Archived' },
];

export function LeadFilters({ filters, onFiltersChange, sources }: LeadFiltersProps) {
  const hasActiveFilters =
    filters.search !== '' ||
    filters.status !== 'all' ||
    filters.source !== 'all' ||
    filters.scoreRange[0] !== 0 ||
    filters.scoreRange[1] !== 100;

  const clearFilters = () => {
    onFiltersChange({
      search: '',
      status: 'all',
      scoreRange: [0, 100],
      source: 'all',
    });
  };

  return (
    <div className="flex flex-col sm:flex-row gap-3">
      {/* Search */}
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search by name, email, or company..."
          value={filters.search}
          onChange={(e) => onFiltersChange({ ...filters, search: e.target.value })}
          className="pl-9"
        />
      </div>

      {/* Status Select */}
      <Select
        value={filters.status}
        onValueChange={(value) => onFiltersChange({ ...filters, status: value as LeadStatus | 'all' })}
      >
        <SelectTrigger className="w-full sm:w-40">
          <SelectValue placeholder="Status" />
        </SelectTrigger>
        <SelectContent>
          {statuses.map((status) => (
            <SelectItem key={status.value} value={status.value}>
              {status.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {/* Source Select */}
      <Select
        value={filters.source}
        onValueChange={(value) => onFiltersChange({ ...filters, source: value })}
      >
        <SelectTrigger className="w-full sm:w-40">
          <SelectValue placeholder="Source" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Sources</SelectItem>
          {sources.map((source) => (
            <SelectItem key={source} value={source}>
              {source}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {/* Advanced Filters Sheet */}
      <Sheet>
        <SheetTrigger asChild>
          <Button variant="outline" className="gap-2">
            <Filter className="h-4 w-4" />
            Filters
            {hasActiveFilters && (
              <span className="ml-1 h-5 w-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center">
                !
              </span>
            )}
          </Button>
        </SheetTrigger>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Filter Leads</SheetTitle>
            <SheetDescription>
              Refine your lead list with advanced filters
            </SheetDescription>
          </SheetHeader>
          <div className="mt-6 space-y-6">
            {/* Score Range */}
            <div className="space-y-4">
              <Label>
                Score Range: {filters.scoreRange[0]} - {filters.scoreRange[1]}
              </Label>
              <Slider
                min={0}
                max={100}
                step={5}
                value={filters.scoreRange}
                onValueChange={(value) =>
                  onFiltersChange({ ...filters, scoreRange: value as [number, number] })
                }
                className="py-4"
              />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>Low</span>
                <span>Medium</span>
                <span>High</span>
              </div>
            </div>

            {/* Clear Filters */}
            {hasActiveFilters && (
              <Button variant="outline" className="w-full gap-2" onClick={clearFilters}>
                <X className="h-4 w-4" />
                Clear All Filters
              </Button>
            )}
          </div>
        </SheetContent>
      </Sheet>

      {/* Clear button (shown when filters active) */}
      {hasActiveFilters && (
        <Button variant="ghost" size="icon" onClick={clearFilters} className="shrink-0">
          <X className="h-4 w-4" />
        </Button>
      )}
    </div>
  );
}

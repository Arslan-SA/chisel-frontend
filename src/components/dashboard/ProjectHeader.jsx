import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { ProgressBar } from '../ui/ProgressBar';
import { Badge } from '../ui/Badge';
import { ChevronDown, Box } from 'lucide-react';

const metadata = [
  { label: 'Project Code', value: 'ST-2024' },
  { label: 'Start Date', value: '12 Jan 2024' },
  { label: 'Target Date', value: '30 Dec 2025' },
  { label: 'Progress', value: '42%', type: 'progress' },
];

export const ProjectHeader = ({ className = '' }) => {
  return (
    <div className={`relative ${className}`}>
      <Card className="overflow-visible">
        <div className="card-body p-6 pb-8">
          <div className="grid lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
                <div>
                  <h1 className="text-3xl font-bold text-[var(--text-primary)]">Skyline Towers</h1>
                  <p className="text-[var(--text-secondary)] mt-1">
                    Residential complex with 3 towers, clubhouse and basement parking
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant="success" size="md" className="capitalize">Active</Badge>
                  <Button variant="secondary" leftIcon={<Box className="w-4 h-4" />}>
                    3D Viewer
                  </Button>
                  <Button variant="outline" rightIcon={<ChevronDown className="w-4 h-4" />}>
                    Actions
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {metadata.map((item, index) => (
                  <div key={index} className="min-w-0">
                    <p className="text-xs text-[var(--text-muted)] uppercase tracking-wider mb-1">
                      {item.label}
                    </p>
                    {item.type === 'progress' ? (
                      <div className="w-full">
                        <ProgressBar value={42} max={100} size="md" showValue showLabel={false} />
                      </div>
                    ) : (
                      <p className="text-sm font-medium text-[var(--text-primary)]">{item.value}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 relative">
              <div className="absolute inset-0 bg-gradient-to-br from-slate-100 to-slate-200 rounded-xl">
                <div className="absolute inset-0 flex items-center justify-center">
                  <Box className="w-48 h-48 text-slate-300" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};
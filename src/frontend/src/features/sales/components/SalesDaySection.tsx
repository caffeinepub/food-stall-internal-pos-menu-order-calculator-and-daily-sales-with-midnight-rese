import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { formatCurrency } from '@/lib/formatCurrency';
import { formatDayKey } from '@/lib/formatDate';
import { OrderItemizedCard } from './OrderItemizedCard';
import type { SalesDay } from '@/backend';

interface SalesDaySectionProps {
  day: SalesDay;
}

export function SalesDaySection({ day }: SalesDaySectionProps) {
  return (
    <Card className="border-primary/30">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">{formatDayKey(day.date)}</CardTitle>
          <div className="text-right">
            <p className="text-xl font-bold text-primary">
              {formatCurrency(day.totalSales)}
            </p>
            <p className="text-sm text-muted-foreground">
              {day.orders.length} {day.orders.length === 1 ? 'order' : 'orders'}
            </p>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {day.orders.map((order, idx) => (
          <OrderItemizedCard key={idx} order={order} orderNumber={idx + 1} />
        ))}
      </CardContent>
    </Card>
  );
}

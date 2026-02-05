import { Card, CardContent } from '@/components/ui/card';
import { formatCurrency } from '@/lib/formatCurrency';
import { formatDateTime } from '@/lib/formatDate';
import type { Order } from '@/backend';

interface OrderItemizedCardProps {
  order: Order;
  orderNumber: number;
}

export function OrderItemizedCard({ order, orderNumber }: OrderItemizedCardProps) {
  return (
    <Card className="border-muted">
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-3">
          <div>
            <p className="font-semibold">Order #{orderNumber}</p>
            <p className="text-sm text-muted-foreground">
              {formatDateTime(order.timestamp)}
            </p>
          </div>
          <p className="text-lg font-bold text-primary">
            {formatCurrency(order.total)}
          </p>
        </div>
        <div className="space-y-2 border-t border-border pt-3">
          {order.items.map((item, itemIdx) => (
            <div
              key={itemIdx}
              className="flex items-center justify-between text-sm"
            >
              <span className="text-foreground">
                {item.menuItem.name} × {item.quantity.toString()}
              </span>
              <span className="font-medium text-muted-foreground">
                {formatCurrency(item.menuItem.price * Number(item.quantity))}
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

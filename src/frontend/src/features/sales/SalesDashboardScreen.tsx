import { useDailySales, useSalesHistory } from '@/hooks/useQueries';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { formatCurrency } from '@/lib/formatCurrency';
import { Calendar, TrendingUp, Loader2 } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { OrderItemizedCard } from './components/OrderItemizedCard';
import { SalesDaySection } from './components/SalesDaySection';

export function SalesDashboardScreen() {
  const { data: dailySales, isLoading: dailyLoading } = useDailySales();
  const { data: salesHistory = [], isLoading: historyLoading } = useSalesHistory();

  const isLoading = dailyLoading || historyLoading;

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  const sortedHistory = [...salesHistory].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Today's Sales */}
      <div className="lg:col-span-1 space-y-6">
        <Card className="border-primary/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Today's Sales
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Total Revenue</p>
                <p className="text-3xl font-bold text-primary">
                  {formatCurrency(dailySales?.totalSales || 0)}
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Orders</p>
                <p className="text-2xl font-semibold">
                  {dailySales?.orders.length || 0}
                </p>
              </div>
              {dailySales && dailySales.orders.length > 0 && (
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Average Order</p>
                  <p className="text-xl font-semibold">
                    {formatCurrency(dailySales.totalSales / dailySales.orders.length)}
                  </p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Today's Orders List */}
        {dailySales && dailySales.orders.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Today's Orders</CardTitle>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[500px] pr-4">
                <div className="space-y-3">
                  {dailySales.orders.map((order, idx) => (
                    <OrderItemizedCard key={idx} order={order} orderNumber={idx + 1} />
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        )}

        {dailySales && dailySales.orders.length === 0 && (
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-muted-foreground">No orders yet today</p>
              <p className="text-sm text-muted-foreground mt-2">
                Orders will appear here as they come in
              </p>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Sales History */}
      <div className="lg:col-span-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Sales History
            </CardTitle>
          </CardHeader>
          <CardContent>
            {sortedHistory.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No sales history yet</p>
                <p className="text-sm text-muted-foreground mt-2">
                  Complete orders to start tracking sales
                </p>
              </div>
            ) : (
              <ScrollArea className="h-[700px] pr-4">
                <div className="space-y-4">
                  {sortedHistory.map((day) => (
                    <SalesDaySection key={day.date} day={day} />
                  ))}
                </div>
              </ScrollArea>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

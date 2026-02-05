import { useState } from 'react';
import { useMenu, useCreateOrder } from '@/hooks/useQueries';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { formatCurrency } from '@/lib/formatCurrency';
import { Plus, Minus, ShoppingCart, Loader2, AlertCircle } from 'lucide-react';
import { toast } from 'sonner';

interface CartItem {
  name: string;
  price: number;
  quantity: number;
}

export function OrderScreen() {
  const { data: menu = [], isLoading: menuLoading, isError, error, refetch } = useMenu();
  const createOrder = useCreateOrder();
  const [cart, setCart] = useState<Record<string, CartItem>>({});

  const addToCart = (item: { name: string; price: number }) => {
    setCart((prev) => ({
      ...prev,
      [item.name]: {
        name: item.name,
        price: item.price,
        quantity: (prev[item.name]?.quantity || 0) + 1,
      },
    }));
  };

  const removeFromCart = (itemName: string) => {
    setCart((prev) => {
      const current = prev[itemName];
      if (!current || current.quantity <= 1) {
        const { [itemName]: _, ...rest } = prev;
        return rest;
      }
      return {
        ...prev,
        [itemName]: { ...current, quantity: current.quantity - 1 },
      };
    });
  };

  const updateQuantity = (itemName: string, quantity: number) => {
    if (quantity <= 0) {
      setCart((prev) => {
        const { [itemName]: _, ...rest } = prev;
        return rest;
      });
      return;
    }
    setCart((prev) => ({
      ...prev,
      [itemName]: { ...prev[itemName], quantity },
    }));
  };

  const cartItems = Object.values(cart);
  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleCompleteOrder = async () => {
    if (cartItems.length === 0) {
      toast.error('Cart is empty');
      return;
    }

    const orderItems: Array<[string, bigint]> = cartItems.map((item) => [
      item.name,
      BigInt(item.quantity),
    ]);

    try {
      await createOrder.mutateAsync(orderItems);
      setCart({});
      toast.success(`Order completed! Total: ${formatCurrency(total)}`);
    } catch (error) {
      toast.error('Failed to complete order');
      console.error(error);
    }
  };

  const handleRetry = () => {
    refetch();
  };

  if (menuLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (isError) {
    return (
      <Card>
        <CardContent className="py-12">
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Error Loading Menu</AlertTitle>
            <AlertDescription className="mt-2">
              Failed to load menu items. Please check your connection and try again.
              {error && (
                <div className="mt-2 text-sm opacity-80">
                  {error instanceof Error ? error.message : 'Unknown error occurred'}
                </div>
              )}
            </AlertDescription>
          </Alert>
          <div className="flex justify-center mt-4">
            <Button onClick={handleRetry} variant="outline">
              Retry
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (menu.length === 0) {
    return (
      <Card>
        <CardContent className="py-12 text-center">
          <p className="text-muted-foreground">No menu items available. Add items in the Menu tab.</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Menu Items */}
      <div className="lg:col-span-2">
        <Card>
          <CardHeader>
            <CardTitle>Menu</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {menu.map((item) => (
                <Card key={item.name} className="hover:bg-accent/50 transition-colors">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold text-lg">{item.name}</h3>
                      <span className="text-lg font-bold text-primary">
                        {formatCurrency(item.price)}
                      </span>
                    </div>
                    <Button
                      onClick={() => addToCart(item)}
                      className="w-full"
                      size="sm"
                    >
                      <Plus className="h-4 w-4 mr-2" />
                      Add to Order
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Cart */}
      <div className="lg:col-span-1">
        <Card className="sticky top-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ShoppingCart className="h-5 w-5" />
              Current Order
            </CardTitle>
          </CardHeader>
          <CardContent>
            {cartItems.length === 0 ? (
              <p className="text-center text-muted-foreground py-8">
                No items in cart
              </p>
            ) : (
              <div className="space-y-4">
                {cartItems.map((item) => (
                  <div key={item.name} className="flex flex-col gap-2 pb-4 border-b border-border last:border-0">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <p className="font-medium">{item.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {formatCurrency(item.price)} each
                        </p>
                      </div>
                      <p className="font-semibold">
                        {formatCurrency(item.price * item.quantity)}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => removeFromCart(item.name)}
                      >
                        <Minus className="h-4 w-4" />
                      </Button>
                      <Input
                        type="number"
                        min="0"
                        value={item.quantity}
                        onChange={(e) => updateQuantity(item.name, parseInt(e.target.value) || 0)}
                        className="w-20 text-center"
                      />
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => addToCart(item)}
                      >
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
          {cartItems.length > 0 && (
            <CardFooter className="flex flex-col gap-4">
              <div className="w-full flex items-center justify-between text-lg font-bold">
                <span>Total:</span>
                <span className="text-primary">{formatCurrency(total)}</span>
              </div>
              <Button
                onClick={handleCompleteOrder}
                disabled={createOrder.isPending}
                className="w-full"
                size="lg"
              >
                {createOrder.isPending ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Processing...
                  </>
                ) : (
                  'Complete Order'
                )}
              </Button>
            </CardFooter>
          )}
        </Card>
      </div>
    </div>
  );
}

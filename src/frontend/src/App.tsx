import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { OrderScreen } from '@/features/orders/OrderScreen';
import { MenuManagementScreen } from '@/features/menu/MenuManagementScreen';
import { SalesDashboardScreen } from '@/features/sales/SalesDashboardScreen';
import { ActorProvider } from '@/contexts/ActorContext';
import { ShoppingCart, Menu, TrendingUp } from 'lucide-react';

function App() {
  return (
    <ActorProvider>
      <div className="min-h-screen bg-background">
        {/* Background texture */}
        <div 
          className="fixed inset-0 opacity-5 pointer-events-none"
          style={{
            backgroundImage: 'url(/assets/generated/midnight-texture.dim_1920x1080.png)',
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        />
        
        <div className="relative z-10">
          <header className="border-b border-border bg-card/50 backdrop-blur-sm pt-safe">
            <div className="container mx-auto px-4 py-4">
              <h1 className="text-2xl font-bold text-foreground">SAYCHEESE</h1>
              <p className="text-sm text-muted-foreground">Order management & sales tracking</p>
            </div>
          </header>

          <main className="container mx-auto px-4 py-6">
            <Tabs defaultValue="order" className="w-full">
              <TabsList className="grid w-full grid-cols-3 mb-6">
                <TabsTrigger value="order" className="flex items-center gap-2">
                  <ShoppingCart className="h-4 w-4" />
                  <span>Order</span>
                </TabsTrigger>
                <TabsTrigger value="menu" className="flex items-center gap-2">
                  <Menu className="h-4 w-4" />
                  <span>Menu</span>
                </TabsTrigger>
                <TabsTrigger value="sales" className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4" />
                  <span>Sales</span>
                </TabsTrigger>
              </TabsList>

              <TabsContent value="order">
                <OrderScreen />
              </TabsContent>

              <TabsContent value="menu">
                <MenuManagementScreen />
              </TabsContent>

              <TabsContent value="sales">
                <SalesDashboardScreen />
              </TabsContent>
            </Tabs>
          </main>

          <footer className="border-t border-border bg-card/50 backdrop-blur-sm mt-12">
            <div className="container mx-auto px-4 py-6 text-center text-sm text-muted-foreground">
              © 2026. Built with ❤️ using{' '}
              <a 
                href="https://caffeine.ai" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-foreground hover:text-primary transition-colors"
              >
                caffeine.ai
              </a>
            </div>
          </footer>
        </div>
      </div>
    </ActorProvider>
  );
}

export default App;

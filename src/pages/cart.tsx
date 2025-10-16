import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { ShoppingCart, Trash2, Plus, Minus, ArrowRight, CreditCard } from "lucide-react";
import { Link } from "wouter";
import { useCart } from "@/contexts/cart-context";

export default function Cart() {
  const { items, removeFromCart, updateQuantity, clearCart, getTotalItems, getTotalPrice } = useCart();
  const { toast } = useToast();

  const handleCheckout = () => {
    if (items.length === 0) {
      toast({
        title: "السلة فارغة",
        description: "الرجاء إضافة منتجات للسلة أولاً",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "جاري المعالجة",
      description: "سيتم توجيهك لصفحة الدفع قريباً...",
    });

    setTimeout(() => {
      clearCart();
      toast({
        title: "تم إتمام الطلب بنجاح",
        description: "شكراً لك! سيتم التواصل معك قريباً",
      });
    }, 2000);
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen pt-24 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="p-12 text-center">
            <div className="max-w-md mx-auto">
              <div className="h-24 w-24 rounded-full bg-muted mx-auto mb-6 flex items-center justify-center">
                <ShoppingCart className="h-12 w-12 text-muted-foreground" />
              </div>
              <h2 className="text-2xl font-bold mb-3">سلة التسوق فارغة</h2>
              <p className="text-muted-foreground mb-6">
                لم تقم بإضافة أي منتجات بعد. تصفح المنتجات وأضف ما يعجبك!
              </p>
              <Link href="/ecocrafts">
                <Button size="lg">
                  <ArrowRight className="ml-2 h-5 w-5" />
                  تصفح المنتجات
                </Button>
              </Link>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-4xl font-bold">سلة التسوق</h1>
          <Button variant="ghost" onClick={clearCart}>
            إفراغ السلة
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <Card key={item.craft.id} className="p-6">
                <div className="flex gap-6">
                  <div className="relative w-32 h-32 rounded-lg overflow-hidden shrink-0">
                    <img
                      src={item.craft.image}
                      alt={item.craft.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4 mb-3">
                      <div>
                        <Link href={`/ecocrafts/${item.craft.id}`}>
                          <h3 className="text-xl font-semibold hover:text-primary transition-colors cursor-pointer">
                            {item.craft.title}
                          </h3>
                        </Link>
                        <p className="text-sm text-muted-foreground line-clamp-2 mt-1">
                          {item.craft.description}
                        </p>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => removeFromCart(item.craft.id)}
                        className="text-destructive hover:text-destructive hover:bg-destructive/10"
                      >
                        <Trash2 className="h-5 w-5" />
                      </Button>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => updateQuantity(item.craft.id, item.quantity - 1)}
                          disabled={item.quantity <= 1}
                          className="h-8 w-8"
                        >
                          <Minus className="h-3 w-3" />
                        </Button>
                        <Input
                          type="number"
                          value={item.quantity}
                          onChange={(e) => updateQuantity(item.craft.id, parseInt(e.target.value) || 1)}
                          className="w-16 h-8 text-center"
                          min="1"
                          max={item.craft.stock}
                        />
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => updateQuantity(item.craft.id, item.quantity + 1)}
                          disabled={item.quantity >= item.craft.stock}
                          className="h-8 w-8"
                        >
                          <Plus className="h-3 w-3" />
                        </Button>
                      </div>

                      <div className="text-left">
                        <p className="text-sm text-muted-foreground">
                          {item.craft.price} ر.س × {item.quantity}
                        </p>
                        <p className="text-xl font-bold text-primary">
                          {item.craft.price * item.quantity} ر.س
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <div className="lg:col-span-1">
            <Card className="p-6 sticky top-24">
              <h2 className="text-2xl font-bold mb-6">ملخص الطلب</h2>

              <div className="space-y-3 mb-6">
                <div className="flex items-center justify-between text-lg">
                  <span className="text-muted-foreground">عدد المنتجات</span>
                  <span className="font-semibold">{getTotalItems()}</span>
                </div>

                <div className="flex items-center justify-between text-lg">
                  <span className="text-muted-foreground">المجموع الفرعي</span>
                  <span className="font-semibold">{getTotalPrice()} ر.س</span>
                </div>

                <div className="flex items-center justify-between text-lg">
                  <span className="text-muted-foreground">الشحن</span>
                  <span className="font-semibold text-green-600">مجاني</span>
                </div>

                <Separator />

                <div className="flex items-center justify-between text-xl">
                  <span className="font-bold">الإجمالي</span>
                  <span className="font-bold text-primary text-2xl">
                    {getTotalPrice()} ر.س
                  </span>
                </div>
              </div>

              <Button size="lg" className="w-full mb-3" onClick={handleCheckout}>
                <CreditCard className="ml-2 h-5 w-5" />
                إتمام الطلب
              </Button>

              <Link href="/ecocrafts">
                <Button size="lg" variant="outline" className="w-full">
                  <ArrowRight className="ml-2 h-5 w-5" />
                  متابعة التسوق
                </Button>
              </Link>

              <div className="mt-6 p-4 bg-accent/50 rounded-lg">
                <p className="text-sm text-muted-foreground text-center">
                  🌿 بشرائك منتجات معاد تدويرها، أنت تساهم في حماية البيئة
                </p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

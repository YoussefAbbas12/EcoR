import { useState } from "react";
import { useRoute } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { User, ArrowRight, ShoppingCart, Sparkles, Minus, Plus, Check } from "lucide-react";
import { Link } from "wouter";
import { useCart } from "@/contexts/cart-context";
import type { Craft } from "../schema";

export default function CraftDetail() {
  const [, params] = useRoute("/ecocrafts/:id");
  const craftId = params?.id;
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();
  const { toast } = useToast();

  const { data: crafts, isLoading } = useQuery<Craft[]>({
    queryKey: ["/api/crafts"],
  });

  const craft = crafts?.find((c) => c.id === craftId);

  if (isLoading) {
    return (
      <div className="min-h-screen pt-24 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="aspect-square rounded-lg bg-muted animate-pulse" />
            <div className="space-y-6">
              <div className="h-8 bg-muted rounded animate-pulse" />
              <div className="h-4 bg-muted rounded animate-pulse w-3/4" />
              <div className="h-4 bg-muted rounded animate-pulse w-1/2" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!craft) {
    return (
      <div className="min-h-screen pt-24 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="p-12 text-center">
            <h2 className="text-2xl font-bold mb-4">المنتج غير موجود</h2>
            <Link href="/ecocrafts">
              <Button>
                <ArrowRight className="ml-2 h-4 w-4" />
                العودة للمنتجات
              </Button>
            </Link>
          </Card>
        </div>
      </div>
    );
  }

  const categories = [
    { value: "decor", label: "ديكور" },
    { value: "accessories", label: "إكسسوارات" },
    { value: "furniture", label: "أثاث" },
    { value: "art", label: "أعمال فنية" },
  ];

  const handleAddToCart = () => {
    if (quantity > craft.stock) {
      toast({
        title: "الكمية غير متوفرة",
        description: `المخزون المتاح: ${craft.stock}`,
        variant: "destructive",
      });
      return;
    }

    addToCart(craft, quantity);
    toast({
      title: "تمت الإضافة للسلة",
      description: `تم إضافة ${quantity} من ${craft.title} إلى سلة التسوق`,
    });
  };

  return (
    <div className="min-h-screen pt-24 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link href="/ecocrafts">
          <Button variant="ghost" className="mb-6">
            <ArrowRight className="ml-2 h-4 w-4" />
            العودة للمنتجات
          </Button>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div className="relative aspect-square rounded-lg overflow-hidden">
              <img
                src={craft.image}
                alt={craft.title}
                className="w-full h-full object-cover"
              />
              {craft.stock < 5 && craft.stock > 0 && (
                <Badge className="absolute top-4 left-4 bg-destructive text-destructive-foreground">
                  متبقي {craft.stock} فقط
                </Badge>
              )}
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <div className="flex items-start justify-between gap-4 mb-3">
                <h1 className="text-3xl font-bold">{craft.title}</h1>
                <Badge className="text-sm">
                  {categories.find((c) => c.value === craft.category)?.label}
                </Badge>
              </div>
              <p className="text-muted-foreground text-lg">{craft.description}</p>
            </div>

            <Card className="p-4 bg-accent/50">
              <div className="flex items-start gap-3">
                <Sparkles className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold mb-1">المواد المستخدمة</h3>
                  <p className="text-sm text-muted-foreground">{craft.materials}</p>
                </div>
              </div>
            </Card>

            {craft.story && (
              <div>
                <h3 className="font-semibold mb-2">قصة المنتج</h3>
                <p className="text-muted-foreground">{craft.story}</p>
              </div>
            )}

            <Separator />

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-lg text-muted-foreground">السعر</span>
                <span className="text-3xl font-bold text-primary">
                  {craft.price} ر.س
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-lg text-muted-foreground">المخزون</span>
                <span className="text-xl font-semibold">
                  {craft.stock > 0 ? (
                    <Badge variant="outline" className="gap-1">
                      <Check className="h-4 w-4 text-green-500" />
                      متوفر ({craft.stock})
                    </Badge>
                  ) : (
                    <Badge variant="destructive">نفذ المخزون</Badge>
                  )}
                </span>
              </div>
            </div>

            <Separator />

            {craft.stock > 0 && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>الكمية</Label>
                  <div className="flex items-center gap-3">
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      disabled={quantity <= 1}
                    >
                      <Minus className="h-4 w-4" />
                    </Button>
                    <Input
                      type="number"
                      value={quantity}
                      onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                      className="w-20 text-center"
                      min="1"
                      max={craft.stock}
                    />
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => setQuantity(Math.min(craft.stock, quantity + 1))}
                      disabled={quantity >= craft.stock}
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                <div className="flex items-center justify-between text-lg font-semibold">
                  <span>الإجمالي</span>
                  <span className="text-2xl text-primary">{craft.price * quantity} ر.س</span>
                </div>

                <Button size="lg" className="w-full" onClick={handleAddToCart}>
                  <ShoppingCart className="ml-2 h-5 w-5" />
                  أضف إلى السلة
                </Button>

                <Link href="/cart">
                  <Button size="lg" variant="outline" className="w-full">
                    عرض السلة
                  </Button>
                </Link>
              </div>
            )}

            <Card className="p-4">
              <h3 className="font-semibold mb-3">معلومات الصانع</h3>
              <div className="flex items-center gap-3">
                {craft.creatorAvatar ? (
                  <img
                    src={craft.creatorAvatar}
                    alt={craft.creatorName}
                    className="h-12 w-12 rounded-full"
                  />
                ) : (
                  <div className="h-12 w-12 rounded-full bg-secondary flex items-center justify-center">
                    <User className="h-6 w-6" />
                  </div>
                )}
                <div>
                  <p className="font-medium">{craft.creatorName}</p>
                  <p className="text-sm text-muted-foreground">صانع معتمد</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

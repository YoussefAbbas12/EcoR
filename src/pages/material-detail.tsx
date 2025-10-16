import { useRoute } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { MapPin, User, ArrowRight, Phone, MessageCircle } from "lucide-react";
import { Link } from "wouter";
import type { Material } from "../schema";

export default function MaterialDetail() {
  const [, params] = useRoute("/ecomarket/:id");
  const materialId = params?.id;

  const { data: materials, isLoading } = useQuery<Material[]>({
    queryKey: ["/api/materials"],
  });

  const material = materials?.find((m) => m.id === materialId);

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

  if (!material) {
    return (
      <div className="min-h-screen pt-24 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="p-12 text-center">
            <h2 className="text-2xl font-bold mb-4">المادة غير موجودة</h2>
            <Link href="/ecomarket">
              <Button>
                <ArrowRight className="ml-2 h-4 w-4" />
                العودة للسوق
              </Button>
            </Link>
          </Card>
        </div>
      </div>
    );
  }

  const materialTypes = [
    { value: "plastic", label: "بلاستيك" },
    { value: "metal", label: "معدن" },
    { value: "paper", label: "ورق" },
    { value: "glass", label: "زجاج" },
    { value: "electronic", label: "إلكترونيات" },
  ];

  return (
    <div className="min-h-screen pt-24 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link href="/ecomarket">
          <Button variant="ghost" className="mb-6">
            <ArrowRight className="ml-2 h-4 w-4" />
            العودة للسوق
          </Button>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div className="relative aspect-square rounded-lg overflow-hidden">
              <img
                src={material.image}
                alt={material.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <div className="flex items-start justify-between gap-4 mb-3">
                <h1 className="text-3xl font-bold">{material.title}</h1>
                <Badge className="text-sm">
                  {materialTypes.find((t) => t.value === material.type)?.label}
                </Badge>
              </div>
              <p className="text-muted-foreground text-lg">{material.description}</p>
            </div>

            <Separator />

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-lg text-muted-foreground">السعر</span>
                <span className="text-3xl font-bold text-primary">
                  {material.price} ر.س
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-lg text-muted-foreground">الكمية</span>
                <span className="text-xl font-semibold">
                  {material.quantity} {material.unit}
                </span>
              </div>

              <div className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="h-5 w-5" />
                <span>{material.location}</span>
              </div>
            </div>

            <Separator />

            <Card className="p-4">
              <h3 className="font-semibold mb-3">معلومات البائع</h3>
              <div className="flex items-center gap-3">
                {material.sellerAvatar ? (
                  <img
                    src={material.sellerAvatar}
                    alt={material.sellerName}
                    className="h-12 w-12 rounded-full"
                  />
                ) : (
                  <div className="h-12 w-12 rounded-full bg-secondary flex items-center justify-center">
                    <User className="h-6 w-6" />
                  </div>
                )}
                <div>
                  <p className="font-medium">{material.sellerName}</p>
                  <p className="text-sm text-muted-foreground">بائع نشط</p>
                </div>
              </div>
            </Card>

            <div className="grid grid-cols-2 gap-3">
              <Button size="lg" className="w-full">
                <Phone className="ml-2 h-5 w-5" />
                اتصل الآن
              </Button>
              <Button size="lg" variant="outline" className="w-full">
                <MessageCircle className="ml-2 h-5 w-5" />
                راسل البائع
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

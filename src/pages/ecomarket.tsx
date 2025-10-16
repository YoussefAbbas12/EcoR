import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Plus, Search, MapPin, User } from "lucide-react";
import { Link } from "wouter";
import type { Material } from "../schema";

export default function EcoMarket() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("newest");

  const { data: materials, isLoading } = useQuery<Material[]>({
    queryKey: ["/api/materials"],
  });

  const materialTypes = [
    { value: "all", label: "جميع الأنواع" },
    { value: "plastic", label: "بلاستيك" },
    { value: "metal", label: "معدن" },
    { value: "paper", label: "ورق" },
    { value: "glass", label: "زجاج" },
    { value: "electronic", label: "إلكترونيات" },
  ];

  const filteredMaterials = materials?.filter((material) => {
    const matchesSearch = material.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         material.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === "all" || material.type === filterType;
    return matchesSearch && matchesType;
  });

  return (
    <div className="min-h-screen py-8 pt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-4xl font-bold text-foreground mb-2">سوق المواد القابلة لإعادة التدوير</h1>
            <p className="text-muted-foreground">اعرض أو اشترِ مواد قابلة لإعادة التدوير</p>
          </div>
          <Link href="/ecomarket/add">
            <Button size="lg" className="rounded-full" data-testid="button-add-material">
              <Plus className="ml-2 h-5 w-5" />
              أضف مادة
            </Button>
          </Link>
        </div>

        {/* Filters */}
        <Card className="p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="search">بحث</Label>
              <div className="relative">
                <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="search"
                  placeholder="ابحث عن مواد..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pr-10"
                  data-testid="input-search"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="type">نوع المادة</Label>
              <Select value={filterType} onValueChange={setFilterType}>
                <SelectTrigger id="type" data-testid="select-type">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {materialTypes.map((type) => (
                    <SelectItem key={type.value} value={type.value}>
                      {type.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="sort">ترتيب حسب</Label>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger id="sort" data-testid="select-sort">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="newest">الأحدث</SelectItem>
                  <SelectItem value="price-low">السعر: من الأقل للأعلى</SelectItem>
                  <SelectItem value="price-high">السعر: من الأعلى للأقل</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </Card>

        {/* Materials Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <Card key={i} className="overflow-hidden">
                <Skeleton className="h-48 w-full" />
                <div className="p-4 space-y-3">
                  <Skeleton className="h-6 w-3/4" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
              </Card>
            ))}
          </div>
        ) : filteredMaterials && filteredMaterials.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredMaterials.map((material) => (
              <Link key={material.id} href={`/ecomarket/${material.id}`}>
                <Card
                  className="overflow-hidden hover-elevate active-elevate-2 cursor-pointer transition-all group h-full flex flex-col"
                  data-testid={`card-material-${material.id}`}
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={material.image}
                      alt={material.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <Badge className="absolute top-3 right-3 bg-primary text-primary-foreground">
                      {materialTypes.find(t => t.value === material.type)?.label}
                    </Badge>
                  </div>

                  <div className="p-4 flex-1 flex flex-col">
                    <h3 className="text-lg font-semibold mb-2 line-clamp-1">{material.title}</h3>
                    <p className="text-sm text-muted-foreground mb-3 line-clamp-2 flex-1">
                      {material.description}
                    </p>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-2xl font-bold text-primary">
                          {material.price} ر.س
                        </span>
                        <span className="text-sm text-muted-foreground">
                          {material.quantity} {material.unit}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <MapPin className="h-4 w-4" />
                        <span className="line-clamp-1">{material.location}</span>
                      </div>

                      <div className="flex items-center gap-2 pt-2 border-t border-border">
                        {material.sellerAvatar ? (
                          <img
                            src={material.sellerAvatar}
                            alt={material.sellerName}
                            className="h-6 w-6 rounded-full"
                          />
                        ) : (
                          <div className="h-6 w-6 rounded-full bg-secondary flex items-center justify-center">
                            <User className="h-3 w-3" />
                          </div>
                        )}
                        <span className="text-sm font-medium">{material.sellerName}</span>
                      </div>
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        ) : (
          <Card className="p-12 text-center">
            <div className="max-w-md mx-auto">
              <div className="h-16 w-16 rounded-full bg-muted mx-auto mb-4 flex items-center justify-center">
                <Search className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-2">لا توجد مواد</h3>
              <p className="text-muted-foreground mb-6">
                لم نجد أي مواد تطابق معايير البحث. جرب تغيير الفلاتر.
              </p>
              <Link href="/ecomarket/add">
                <Button data-testid="button-add-first">
                  <Plus className="ml-2 h-4 w-4" />
                  أضف أول مادة
                </Button>
              </Link>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}

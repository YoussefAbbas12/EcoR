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
import { Plus, Search, ShoppingCart, User, Sparkles } from "lucide-react";
import { Link } from "wouter";
import type { Craft } from "../schema";

export default function EcoCrafts() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState<string>("all");

  const { data: crafts, isLoading } = useQuery<Craft[]>({
    queryKey: ["/api/crafts"],
  });

  const categories = [
    { value: "all", label: "جميع الفئات" },
    { value: "decor", label: "ديكور" },
    { value: "accessories", label: "إكسسوارات" },
    { value: "furniture", label: "أثاث" },
    { value: "art", label: "أعمال فنية" },
  ];

  const filteredCrafts = crafts?.filter((craft) => {
    const matchesSearch = craft.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         craft.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === "all" || craft.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen py-8 pt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-4xl font-bold text-foreground mb-2">منتجات مُعاد تدويرها</h1>
            <p className="text-muted-foreground">اكتشف منتجات فريدة مصنوعة من مواد معاد تدويرها</p>
          </div>
          <div className="flex gap-3">
            <Link href="/cart">
              <Button variant="outline" size="lg" className="rounded-full" data-testid="button-view-cart">
                <ShoppingCart className="ml-2 h-5 w-5" />
                السلة
              </Button>
            </Link>
            <Link href="/ecocrafts/add">
              <Button size="lg" className="rounded-full" data-testid="button-add-craft">
                <Plus className="ml-2 h-5 w-5" />
                أضف منتج
              </Button>
            </Link>
          </div>
        </div>

        {/* Filters */}
        <Card className="p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="search">بحث</Label>
              <div className="relative">
                <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="search"
                  placeholder="ابحث عن منتجات..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pr-10"
                  data-testid="input-search"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="category">الفئة</Label>
              <Select value={filterCategory} onValueChange={setFilterCategory}>
                <SelectTrigger id="category" data-testid="select-category">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((cat) => (
                    <SelectItem key={cat.value} value={cat.value}>
                      {cat.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </Card>

        {/* Products Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <Card key={i} className="overflow-hidden">
                <Skeleton className="h-64 w-full" />
                <div className="p-4 space-y-3">
                  <Skeleton className="h-6 w-3/4" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
              </Card>
            ))}
          </div>
        ) : filteredCrafts && filteredCrafts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredCrafts.map((craft) => (
              <Link key={craft.id} href={`/ecocrafts/${craft.id}`}>
                <Card
                  className="overflow-hidden hover-elevate active-elevate-2 cursor-pointer transition-all group h-full flex flex-col"
                  data-testid={`card-craft-${craft.id}`}
                >
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={craft.image}
                      alt={craft.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <Badge className="absolute top-3 right-3 bg-primary text-primary-foreground">
                      {categories.find(c => c.value === craft.category)?.label}
                    </Badge>
                    {craft.stock < 5 && craft.stock > 0 && (
                      <Badge className="absolute top-3 left-3 bg-destructive text-destructive-foreground">
                        متبقي {craft.stock}
                      </Badge>
                    )}
                  </div>

                  <div className="p-4 flex-1 flex flex-col">
                    <h3 className="text-lg font-semibold mb-2 line-clamp-1">{craft.title}</h3>
                    <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                      {craft.description}
                    </p>

                    <div className="flex items-start gap-2 mb-3 p-3 bg-accent/50 rounded-lg">
                      <Sparkles className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                      <p className="text-xs text-muted-foreground line-clamp-2">
                        {craft.materials}
                      </p>
                    </div>

                    <div className="mt-auto space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-2xl font-bold text-primary">
                          {craft.price} ر.س
                        </span>
                      </div>

                      <div className="flex items-center gap-2 pt-2 border-t border-border">
                        {craft.creatorAvatar ? (
                          <img
                            src={craft.creatorAvatar}
                            alt={craft.creatorName}
                            className="h-6 w-6 rounded-full"
                          />
                        ) : (
                          <div className="h-6 w-6 rounded-full bg-secondary flex items-center justify-center">
                            <User className="h-3 w-3" />
                          </div>
                        )}
                        <span className="text-sm font-medium">{craft.creatorName}</span>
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
              <h3 className="text-xl font-semibold mb-2">لا توجد منتجات</h3>
              <p className="text-muted-foreground mb-6">
                لم نجد أي منتجات تطابق معايير البحث. جرب تغيير الفلاتر.
              </p>
              <Link href="/ecocrafts/add">
                <Button data-testid="button-add-first">
                  <Plus className="ml-2 h-4 w-4" />
                  أضف أول منتج
                </Button>
              </Link>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}

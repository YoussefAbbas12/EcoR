import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { z } from "zod";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { Loader2, ArrowRight } from "lucide-react";
import type { User } from "../schema";

const formSchema = z.object({
  title: z.string().min(5, "العنوان يجب أن يكون 5 أحرف على الأقل"),
  description: z.string().min(20, "الوصف يجب أن يكون 20 حرف على الأقل"),
  story: z.string().min(20, "القصة يجب أن تكون 20 حرف على الأقل"),
  category: z.enum(["decor", "accessories", "furniture", "art"]),
  price: z.coerce.number().positive("السعر يجب أن يكون أكبر من صفر"),
  image: z.string().url("رابط الصورة غير صحيح"),
  materials: z.string().min(10, "وصف المواد يجب أن يكون 10 أحرف على الأقل"),
  stock: z.coerce.number().int().positive("المخزون يجب أن يكون أكبر من صفر"),
});

export default function AddCraft() {
  const [, navigate] = useLocation();
  const { toast } = useToast();

  const { data: currentUser } = useQuery<User>({
    queryKey: ["/api/users/current"],
  });

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      description: "",
      story: "",
      category: "decor",
      price: 0,
      image: "",
      materials: "",
      stock: 1,
    },
  });

  const mutation = useMutation({
    mutationFn: async (values: z.infer<typeof formSchema>) => {
      if (!currentUser) throw new Error("User not found");

      return apiRequest("POST", "/api/crafts", {
        ...values,
        creatorId: currentUser.id,
        creatorName: currentUser.username,
        creatorAvatar: currentUser.avatar || "",
      });
    },
    onSuccess: (data: any) => {
      if (data.user) {
        queryClient.setQueryData(["/api/users/current"], data.user);
      }
      queryClient.invalidateQueries({ queryKey: ["/api/crafts"] });
      queryClient.invalidateQueries({ queryKey: ["/api/crafts/my"] });
      toast({
        title: "تم إضافة المنتج بنجاح!",
        description: "حصلت على 20 نقطة بيئية",
      });
      navigate("/ecocrafts");
    },
    onError: () => {
      toast({
        title: "حدث خطأ",
        description: "لم نتمكن من إضافة المنتج. حاول مرة أخرى.",
        variant: "destructive",
      });
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    mutation.mutate(values);
  }

  const categories = [
    { value: "decor", label: "ديكور" },
    { value: "accessories", label: "إكسسوارات" },
    { value: "furniture", label: "أثاث" },
    { value: "art", label: "أعمال فنية" },
  ];

  return (
    <div className="min-h-screen py-8 pt-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">إضافة منتج مُعاد تدويره</h1>
          <p className="text-muted-foreground">شارك إبداعك واحصل على 20 نقطة بيئية</p>
        </div>

        <Card className="p-8">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>اسم المنتج</FormLabel>
                    <FormControl>
                      <Input placeholder="مثال: حامل أقلام من الزجاجات" {...field} data-testid="input-title" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>الوصف</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="اكتب وصفاً تفصيلياً للمنتج..."
                        className="min-h-24"
                        {...field}
                        data-testid="input-description"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="story"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>قصة إعادة التدوير</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="كيف صنعت هذا المنتج؟ ما هي المواد المستخدمة؟"
                        className="min-h-24"
                        {...field}
                        data-testid="input-story"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="materials"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>المواد المعاد تدويرها</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="مثال: 3 زجاجات بلاستيكية + دهان طبيعي"
                        {...field}
                        data-testid="input-materials"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="category"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>الفئة</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger data-testid="select-category">
                            <SelectValue />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {categories.map((cat) => (
                            <SelectItem key={cat.value} value={cat.value}>
                              {cat.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="stock"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>الكمية المتاحة</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="1" {...field} data-testid="input-stock" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="price"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>السعر (ر.س)</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="0" {...field} data-testid="input-price" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="image"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>رابط الصورة</FormLabel>
                    <FormControl>
                      <Input placeholder="https://..." {...field} data-testid="input-image" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="flex gap-4 pt-4">
                <Button
                  type="submit"
                  size="lg"
                  className="flex-1"
                  disabled={mutation.isPending}
                  data-testid="button-submit"
                >
                  {mutation.isPending ? (
                    <>
                      <Loader2 className="ml-2 h-4 w-4 animate-spin" />
                      جاري الإضافة...
                    </>
                  ) : (
                    <>
                      إضافة المنتج
                      <ArrowRight className="mr-2 h-4 w-4" />
                    </>
                  )}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="lg"
                  onClick={() => navigate("/ecocrafts")}
                  disabled={mutation.isPending}
                  data-testid="button-cancel"
                >
                  إلغاء
                </Button>
              </div>
            </form>
          </Form>
        </Card>
      </div>
    </div>
  );
}

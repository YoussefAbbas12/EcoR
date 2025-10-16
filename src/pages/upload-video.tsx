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
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { Loader2, ArrowRight } from "lucide-react";
import type { User } from "../schema";

const formSchema = z.object({
  title: z.string().min(5, "العنوان يجب أن يكون 5 أحرف على الأقل"),
  description: z.string().min(20, "الوصف يجب أن يكون 20 حرف على الأقل"),
  videoUrl: z.string().url("رابط الفيديو غير صحيح"),
  thumbnail: z.string().url("رابط الصورة المصغرة غير صحيح"),
});

export default function UploadVideo() {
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
      videoUrl: "",
      thumbnail: "",
    },
  });

  const mutation = useMutation({
    mutationFn: async (values: z.infer<typeof formSchema>) => {
      if (!currentUser) throw new Error("User not found");

      return apiRequest("POST", "/api/videos", {
        ...values,
        userId: currentUser.id,
        userName: currentUser.username,
        userAvatar: currentUser.avatar || "",
      });
    },
    onSuccess: (data: any) => {
      if (data.user) {
        queryClient.setQueryData(["/api/users/current"], data.user);
      }
      queryClient.invalidateQueries({ queryKey: ["/api/videos"] });
      queryClient.invalidateQueries({ queryKey: ["/api/videos/my"] });
      toast({
        title: "تم رفع الفيديو بنجاح!",
        description: "حصلت على 15 نقطة بيئية",
      });
      navigate("/ecoreels");
    },
    onError: () => {
      toast({
        title: "حدث خطأ",
        description: "لم نتمكن من رفع الفيديو. حاول مرة أخرى.",
        variant: "destructive",
      });
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    mutation.mutate(values);
  }

  return (
    <div className="min-h-screen py-8 pt-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">رفع فيديو بيئي</h1>
          <p className="text-muted-foreground">شارك محتواك الملهم واحصل على 15 نقطة بيئية</p>
        </div>

        <Card className="p-8">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>عنوان الفيديو</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="مثال: كيف تحول الزجاجات لأصيص نباتات"
                        {...field}
                        data-testid="input-title"
                      />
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
                        placeholder="اكتب وصفاً تفصيلياً للفيديو..."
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
                name="videoUrl"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>رابط الفيديو (YouTube أو Vimeo)</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="https://www.youtube.com/watch?v=..."
                        {...field}
                        data-testid="input-video-url"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="thumbnail"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>رابط الصورة المصغرة</FormLabel>
                    <FormControl>
                      <Input placeholder="https://..." {...field} data-testid="input-thumbnail" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="bg-muted/50 p-4 rounded-lg">
                <h3 className="font-semibold mb-2 text-sm">نصائح لفيديو ناجح:</h3>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• اجعل الفيديو قصيراً (15-60 ثانية)</li>
                  <li>• استخدم إضاءة جيدة وصوت واضح</li>
                  <li>• أظهر خطوات إعادة التدوير بوضوح</li>
                  <li>• شارك نصائح عملية ومفيدة</li>
                </ul>
              </div>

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
                      جاري الرفع...
                    </>
                  ) : (
                    <>
                      رفع الفيديو
                      <ArrowRight className="mr-2 h-4 w-4" />
                    </>
                  )}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="lg"
                  onClick={() => navigate("/ecoreels")}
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

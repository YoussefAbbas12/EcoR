import { Button } from "@/components/ui/button";
import { Leaf } from "lucide-react";
import { Link } from "wouter";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <Leaf className="h-24 w-24 text-primary mx-auto mb-6 opacity-50" />
        <h1 className="text-6xl font-bold text-foreground mb-4">404</h1>
        <h2 className="text-2xl font-semibold text-foreground mb-4">
          الصفحة غير موجودة
        </h2>
        <p className="text-muted-foreground mb-8">
          عذراً، الصفحة التي تبحث عنها غير متوفرة أو تم نقلها.
        </p>
        <Link href="/">
          <Button size="lg" className="rounded-full" data-testid="button-go-home">
            العودة للرئيسية
          </Button>
        </Link>
      </div>
    </div>
  );
}

import { Leaf } from "lucide-react";
import { Link } from "wouter";
import { SiInstagram, SiX, SiFacebook } from "react-icons/si";

export function Footer() {
  return (
    <footer className="bg-card border-t border-card-border mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Leaf className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold">EcoReNew</span>
            </div>
            <p className="text-sm text-muted-foreground">
              منصة شاملة لإعادة التدوير الذكية. نحو مستقبل أخضر مستدام.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">روابط سريعة</h3>
            <ul className="space-y-2">
              <li>
                <Link 
                  href="/ecomarket"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors" 
                  data-testid="link-footer-market"
                >
                  سوق المواد
                </Link>
              </li>
              <li>
                <Link 
                  href="/ecocrafts"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors" 
                  data-testid="link-footer-crafts"
                >
                  المنتجات المُعاد تدويرها
                </Link>
              </li>
              <li>
                <Link 
                  href="/ecoreels"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors" 
                  data-testid="link-footer-reels"
                >
                  الفيديوهات
                </Link>
              </li>
            </ul>
          </div>

          {/* About */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">عن المنصة</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  من نحن
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  تواصل معنا
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  الشروط والأحكام
                </a>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">تابعنا</h3>
            <div className="flex gap-3">
              <a
                href="#"
                className="p-2 rounded-full bg-secondary hover-elevate active-elevate-2 transition-all"
                aria-label="Instagram"
                data-testid="link-social-instagram"
              >
                <SiInstagram className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="p-2 rounded-full bg-secondary hover-elevate active-elevate-2 transition-all"
                aria-label="X (Twitter)"
                data-testid="link-social-twitter"
              >
                <SiX className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="p-2 rounded-full bg-secondary hover-elevate active-elevate-2 transition-all"
                aria-label="Facebook"
                data-testid="link-social-facebook"
              >
                <SiFacebook className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border text-center">
          <p className="text-sm text-muted-foreground">
            © 2024 EcoReNew. جميع الحقوق محفوظة.
          </p>
        </div>
      </div>
    </footer>
  );
}

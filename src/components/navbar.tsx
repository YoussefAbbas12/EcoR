import { Link, useLocation } from "wouter";
import { ThemeToggle } from "./theme-toggle";
import { Button } from "@/components/ui/button";
import { Leaf, User, Menu, X, ShoppingCart } from "lucide-react";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { useQuery } from "@tanstack/react-query";
import { useCart } from "@/contexts/cart-context";
import type { User as UserType } from "../schema";

export function Navbar() {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { getTotalItems } = useCart();

  const { data: currentUser } = useQuery<UserType>({
    queryKey: ["/api/users/current"],
  });

  const navItems = [
    { path: "/", label: "EcoReNew" },
    { path: "/ecomarket", label: "سوق المواد الخام" },
    { path: "/ecocrafts", label: "المنتجات المُعاد تدويرها" },
    { path: "/ecoreels", label: "الفيديوهات" },
  ];

  return (
    <nav className="fixed top-0 right-0 left-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link 
            href="/" 
            data-testid="link-home"
            className="flex items-center gap-2 hover-elevate rounded-lg px-3 py-2 -mr-3"
          >
            <Leaf className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold text-foreground">EcoReNew</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <Link 
                key={item.path} 
                href={item.path}
                className={`px-4 py-2 rounded-lg font-medium transition-colors hover-elevate ${
                  location === item.path
                    ? "bg-accent text-accent-foreground"
                    : "text-foreground/80"
                }`}
                data-testid={`link-nav-${item.path.slice(1) || "home"}`}
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link href="/cart">
              <Button variant="ghost" size="icon" className="rounded-full relative" data-testid="button-cart">
                <ShoppingCart className="h-5 w-5" />
                {getTotalItems() > 0 && (
                  <Badge className="absolute -top-1 -left-1 h-5 w-5 flex items-center justify-center p-0 text-xs">
                    {getTotalItems()}
                  </Badge>
                )}
              </Button>
            </Link>
            <Link href="/profile">
              <Button variant="ghost" size="icon" className="rounded-full" data-testid="button-profile">
                <User className="h-5 w-5" />
              </Button>
            </Link>
            {currentUser && (
              <Badge variant="secondary" className="hidden sm:flex gap-1 px-3 py-1">
                <Leaf className="h-3 w-3" />
                <span className="text-xs font-semibold">{currentUser.ecoPoints} نقطة</span>
              </Badge>
            )}

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden rounded-full"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-testid="button-mobile-menu"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-2">
            {navItems.map((item) => (
              <Link 
                key={item.path} 
                href={item.path}
                className={`block px-4 py-2 rounded-lg font-medium transition-colors hover-elevate ${
                  location === item.path
                    ? "bg-accent text-accent-foreground"
                    : "text-foreground/80"
                }`}
                onClick={() => setMobileMenuOpen(false)}
                data-testid={`link-mobile-${item.path.slice(1) || "home"}`}
              >
                {item.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}

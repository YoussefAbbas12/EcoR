import { Link, useLocation } from "wouter";
import { ThemeToggle } from "./theme-toggle";
import { Button } from "@/components/ui/button";
import { Leaf, Menu, X, ShoppingCart } from "lucide-react";
import { useState } from "react";

export function LandingNavbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 right-0 left-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link 
            href="/" 
            className="flex items-center gap-2 hover-elevate rounded-lg px-3 py-2 -mr-3"
          >
            <Leaf className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold text-foreground">EcoReNew</span>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            <button
              onClick={() => scrollToSection('hero')}
              className="px-4 py-2 rounded-lg font-medium transition-colors hover:bg-accent"
            >
              الرئيسية
            </button>
            <button
              onClick={() => scrollToSection('about')}
              className="px-4 py-2 rounded-lg font-medium transition-colors hover:bg-accent"
            >
              عنّا
            </button>
            <button
              onClick={() => scrollToSection('services')}
              className="px-4 py-2 rounded-lg font-medium transition-colors hover:bg-accent"
            >
              خدماتنا
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="px-4 py-2 rounded-lg font-medium transition-colors hover:bg-accent"
            >
              تواصل معنا
            </button>
          </div>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link href="/ecomarket">
              <Button className="rounded-full gap-2">
                <ShoppingCart className="h-4 w-4" />
                ادخل السوق
              </Button>
            </Link>

            <Button
              variant="ghost"
              size="icon"
              className="md:hidden rounded-full"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-2">
            <button
              onClick={() => scrollToSection('hero')}
              className="block w-full text-right px-4 py-2 rounded-lg font-medium transition-colors hover:bg-accent"
            >
              الرئيسية
            </button>
            <button
              onClick={() => scrollToSection('about')}
              className="block w-full text-right px-4 py-2 rounded-lg font-medium transition-colors hover:bg-accent"
            >
              عنّا
            </button>
            <button
              onClick={() => scrollToSection('services')}
              className="block w-full text-right px-4 py-2 rounded-lg font-medium transition-colors hover:bg-accent"
            >
              خدماتنا
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="block w-full text-right px-4 py-2 rounded-lg font-medium transition-colors hover:bg-accent"
            >
              تواصل معنا
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}

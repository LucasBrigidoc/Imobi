import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Building2, LogIn } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isHome = location === "/";
  const navClasses = isHome && !isScrolled 
    ? "fixed top-0 left-0 right-0 z-50 transition-all duration-300"
    : "sticky top-0 z-50 bg-background/95 backdrop-blur-lg border-b transition-all duration-300";

  return (
    <nav className={navClasses}>
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between h-16">
          <Link href="/" data-testid="link-home">
            <div className="flex items-center gap-2 hover-elevate active-elevate-2 px-2 py-1 rounded-md transition-all cursor-pointer">
              <Building2 className={`h-6 w-6 ${isHome && !isScrolled ? 'text-white' : 'text-primary'}`} />
              <span className={`text-xl font-bold ${isHome && !isScrolled ? 'text-white' : 'text-foreground'}`}>
                Imóveis Premium
              </span>
            </div>
          </Link>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button 
              asChild 
              variant={isHome && !isScrolled ? "outline" : "ghost"} 
              className={isHome && !isScrolled ? "bg-background/10 backdrop-blur-sm border-white/20 text-white hover:bg-background/20" : ""}
            >
              <Link href="/admin/login" data-testid="link-admin-login">
                <LogIn className="h-4 w-4 mr-2" />
                Admin
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}

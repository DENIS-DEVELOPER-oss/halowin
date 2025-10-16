'use client';

import { Skull, Menu } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "#detalles", label: "Detalles" },
    { href: "#menu", label: "Menú" },
    { href: "#galeria", label: "Galería" },
    { href: "#ubicacion", label: "Ubicación" },
  ];

  return (
    <header className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
      isScrolled ? "bg-black/80 backdrop-blur-sm border-b border-primary/20" : "bg-transparent"
    )}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex items-center gap-2 text-2xl font-bold font-headline text-primary-foreground hover:text-accent transition-colors duration-300 hover:drop-shadow-[0_0_8px_hsl(var(--accent))]">
            <Skull className="h-6 w-6 text-primary" />
            Crypt Party
          </Link>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-4">
            {navLinks.map(link => (
              <Link key={link.href} href={link.href} className="text-sm font-medium text-primary-foreground hover:text-accent transition-all duration-300 transform hover:scale-110">{link.label}</Link>
            ))}
            <Link href="#entradas" className="text-sm font-medium bg-primary text-primary-foreground hover:bg-accent px-4 py-2 rounded-md transition-all duration-300 transform hover:scale-110">ENTRADAS</Link>
          </nav>

          {/* Mobile Navigation */}
          <div className="md:hidden">
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="text-primary-foreground hover:text-accent hover:bg-transparent">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Abrir menú</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="bg-black/90 border-l border-primary/30 text-primary-foreground">
                <nav className="flex flex-col items-center justify-center h-full gap-8">
                   <Link href="/" className="flex items-center gap-2 text-3xl font-bold font-headline text-primary-foreground mb-8" onClick={() => setIsMobileMenuOpen(false)}>
                      <Skull className="h-8 w-8 text-primary" />
                      Crypt Party
                    </Link>
                  {[...navLinks, { href: "#entradas", label: "ENTRADAS" }].map(link => (
                    <Link 
                      key={link.href} 
                      href={link.href} 
                      className="text-2xl font-medium text-primary-foreground hover:text-accent transition-all duration-300 transform hover:scale-110"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}

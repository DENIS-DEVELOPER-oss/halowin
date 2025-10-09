'use client';

import { Skull } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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
          <nav className="hidden md:flex items-center gap-4">
            <Link href="#detalles" className="text-sm font-medium text-primary-foreground hover:text-accent transition-all duration-300 transform hover:scale-110">Detalles</Link>
            <Link href="#menu" className="text-sm font-medium text-primary-foreground hover:text-accent transition-all duration-300 transform hover:scale-110">Menú</Link>
            <Link href="#galeria" className="text-sm font-medium text-primary-foreground hover:text-accent transition-all duration-300 transform hover:scale-110">Galería</Link>
            <Link href="#ubicacion" className="text-sm font-medium text-primary-foreground hover:text-accent transition-all duration-300 transform hover:scale-110">Ubicación</Link>
            <Link href="#entradas" className="text-sm font-medium bg-primary text-primary-foreground hover:bg-accent px-4 py-2 rounded-md transition-all duration-300 transform hover:scale-110">ENTRADAS</Link>
          </nav>
        </div>
      </div>
    </header>
  );
}

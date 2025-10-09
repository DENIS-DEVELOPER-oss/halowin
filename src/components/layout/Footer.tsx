import { Ghost, Skull, Dna } from 'lucide-react';
import { CoffinIcon } from '@/components/icons/CoffinIcon';
import { BatIcon } from '@/components/icons/BatIcon';

export default function Footer() {
  return (
    <footer className="bg-black border-t border-primary/20 py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center text-muted-foreground">
        <div className="flex justify-center gap-8 mb-6">
          <Skull className="h-8 w-8 text-primary/50 hover:text-accent hover:scale-125 transition-all duration-300 hover:animate-pulse" />
          <CoffinIcon className="h-8 w-8 text-primary/50 hover:text-accent hover:scale-125 transition-all duration-300 hover:animate-pulse" />
          <Ghost className="h-8 w-8 text-primary/50 hover:text-accent hover:scale-125 transition-all duration-300 hover:animate-pulse" />
          <BatIcon className="h-8 w-8 text-primary/50 hover:text-accent hover:scale-125 transition-all duration-300 hover:animate-pulse" />
        </div>
        <p className="text-sm">
          &copy; {new Date().getFullYear()} Crypt Party. Todos los derechos reservados.
        </p>
        <p className="text-xs mt-2">
          www.cryptpartyfest.com
        </p>
      </div>
    </footer>
  );
}

import { Ghost, Skull } from 'lucide-react';
import { SpiderIcon } from '@/components/icons/SpiderIcon';
import { BatIcon } from '../icons/BatIcon';

export default function Footer() {
  return (
    <footer className="bg-black border-t border-primary/20 py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center text-muted-foreground">
        <div className="flex justify-center gap-8 mb-6">
          <Skull className="h-8 w-8 text-primary/50" />
          <BatIcon className="h-8 w-8 text-primary/50" />
          <Ghost className="h-8 w-8 text-primary/50" />
          <SpiderIcon className="h-8 w-8 text-primary/50" />
        </div>
        <p className="text-sm">
          &copy; {new Date().getFullYear()} Fiesta de Jalowin. Todos los derechos reservados.
        </p>
        <p className="text-xs mt-2">
          Prepárate para gritar.
        </p>
      </div>
    </footer>
  );
}

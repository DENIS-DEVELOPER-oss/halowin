import Image from 'next/image';
import Link from 'next/link';
import type { ImagePlaceholder } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { Ticket } from 'lucide-react';

interface HeroSectionProps {
  image?: ImagePlaceholder;
}

export default function HeroSection({ image }: HeroSectionProps) {
  return (
    <section id="hero" className="relative h-screen w-full flex items-center justify-center text-center text-white overflow-hidden">
      {image && (
        <Image
          src={image.imageUrl}
          alt={image.description}
          fill
          className="object-cover animate-pulse-slow"
          priority
          data-ai-hint={image.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-black/80" />
      <div className="relative z-10 flex flex-col items-center p-4">
        <h1 className="font-headline text-6xl sm:text-8xl md:text-9xl lg:text-[12rem] font-black text-primary drop-shadow-[0_5px_20px_hsl(var(--primary)/0.8)]">
          Crypt Party
        </h1>
        <p className="mt-4 max-w-2xl text-lg md:text-xl text-primary-foreground/90 font-body drop-shadow-[0_2px_2px_rgba(0,0,0,0.9)]">
          ¡Ven con tu mejor traje y gana premios!
        </p>
        <Button asChild size="lg" className="mt-8 bg-primary hover:bg-accent transition-all duration-300 transform hover:scale-105 shadow-lg shadow-primary/30 text-lg">
          <Link href="#entradas">
            Pide tu Entrada
            <Ticket className="ml-2 h-5 w-5 animate-bounce" />
          </Link>
        </Button>
      </div>
    </section>
  );
}

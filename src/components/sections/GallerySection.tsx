'use client';

import Image from 'next/image';
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import type { ImagePlaceholder } from '@/lib/placeholder-images';

interface GallerySectionProps {
  images: ImagePlaceholder[];
}

export default function GallerySection({ images }: GallerySectionProps) {
  return (
    <section id="galeria" className="py-20 sm:py-32 bg-background border-y-2 border-primary/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
            <h2 className="font-headline text-5xl md:text-6xl text-primary-foreground">Galería del Terror</h2>
            <p className="mt-4 text-lg text-muted-foreground">Un adelanto de las pesadillas que te esperan.</p>
        </div>
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent>
            {images.map((image) => (
              <CarouselItem key={image.id} className="md:basis-1/2 lg:basis-1/3">
                <div className="p-1">
                  <Card className="overflow-hidden border-primary/20 group">
                    <CardContent className="flex aspect-video items-center justify-center p-0 overflow-hidden">
                      <Image
                        src={image.imageUrl}
                        alt={image.description}
                        width={800}
                        height={600}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        data-ai-hint={image.imageHint}
                      />
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="text-primary-foreground bg-primary hover:bg-accent" />
          <CarouselNext className="text-primary-foreground bg-primary hover:bg-accent" />
        </Carousel>
      </div>
    </section>
  );
}

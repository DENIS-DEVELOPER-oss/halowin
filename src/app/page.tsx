import HeroSection from '@/components/sections/HeroSection';
import DetailsSection from '@/components/sections/DetailsSection';
import GallerySection from '@/components/sections/GallerySection';
import MapSection from '@/components/sections/MapSection';
import RsvpSection from '@/components/sections/RsvpSection';
import MenuSection from '@/components/sections/MenuSection';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-bg');
  const galleryImages = PlaceHolderImages.filter((img) => img.id.startsWith('gallery-'));
  
  return (
    <main>
      <HeroSection image={heroImage} />
      <DetailsSection />
      <MenuSection />
      <GallerySection images={galleryImages} />
      <MapSection />
      <RsvpSection />
    </main>
  );
}

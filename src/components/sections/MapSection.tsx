'use client';

import { APIProvider, Map, Marker } from '@vis.gl/react-google-maps';
import { Skull } from 'lucide-react';

const position = { lat: -15.8402, lng: -70.0219 }; // Puno, Peru
const API_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || '';

export default function MapSection() {
  return (
    <section id="ubicacion" className="py-20 sm:py-32 bg-black">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
            <h2 className="font-headline text-5xl md:text-6xl text-primary">Encuentra tu Destino</h2>
            <p className="mt-4 text-lg text-muted-foreground">El mal te espera en Local de Eventos Pipo - Titikaka 175, Puno.</p>
        </div>
        <div className="aspect-video w-full rounded-lg overflow-hidden border-4 border-primary/50 shadow-lg shadow-primary/20">
          {API_KEY ? (
            <APIProvider apiKey={API_KEY}>
              <Map
                center={position}
                zoom={15}
                mapId="halloween_map"
                disableDefaultUI={true}
                gestureHandling={'greedy'}
                styles={[
                    { elementType: "geometry", stylers: [{ color: "#242f3e" }] },
                    { elementType: "labels.text.stroke", stylers: [{ color: "#242f3e" }] },
                    { elementType: "labels.text.fill", stylers: [{ color: "#746855" }] },
                    { featureType: "administrative.locality", elementType: "labels.text.fill", stylers: [{ color: "#d59563" }] },
                    { featureType: "poi", elementType: "labels.text.fill", stylers: [{ color: "#d59563" }] },
                    { featureType: "poi.park", elementType: "geometry", stylers: [{ color: "#263c3f" }] },
                    { featureType: "poi.park", elementType: "labels.text.fill", stylers: [{ color: "#6b9a76" }] },
                    { featureType: "road", elementType: "geometry", stylers: [{ color: "#38414e" }] },
                    { featureType: "road", elementType: "geometry.stroke", stylers: [{ color: "#212a37" }] },
                    { featureType: "road", elementType: "labels.text.fill", stylers: [{ color: "#9ca5b3" }] },
                    { featureType: "road.highway", elementType: "geometry", stylers: [{ color: "#8b0000" }] },
                    { featureType: "road.highway", elementType: "geometry.stroke", stylers: [{ color: "#1f2835" }] },
                    { featureType: "road.highway", elementType: "labels.text.fill", stylers: [{ color: "#f3d19c" }] },
                    { featureType: "transit", elementType: "geometry", stylers: [{ color: "#2f3948" }] },
                    { featureType: "transit.station", elementType: "labels.text.fill", stylers: [{ color: "#d59563" }] },
                    { featureType: "water", elementType: "geometry", stylers: [{ color: "#17263c" }] },
                    { featureType: "water", elementType: "labels.text.fill", stylers: [{ color: "#515c6d" }] },
                    { featureType: "water", elementType: "labels.text.stroke", stylers: [{ color: "#17263c" }] },
                  ]}
              >
                <Marker position={position}>
                   <div className="transform transition-transform duration-300 hover:scale-125">
                     <Skull className="h-10 w-10 text-accent drop-shadow-lg" />
                   </div>
                </Marker>
              </Map>
            </APIProvider>
          ) : (
            <div className="w-full h-full bg-muted flex items-center justify-center p-4 text-center">
              <p className="text-muted-foreground">No se pudo cargar el mapa. Falta la clave de API de Google Maps.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, Clock, MapPin, Award, Music, Shirt } from "lucide-react";

const details = [
  {
    icon: Calendar,
    title: "Fecha",
    value: "Viernes, 31 de Octubre",
  },
  {
    icon: Clock,
    title: "Hora",
    value: "A partir de las 9:00 PM",
  },
  {
    icon: MapPin,
    title: "Lugar",
    value: "Local de Eventos Pipo, Puno",
  },
  {
    icon: Shirt,
    title: "Concurso de Trajes",
    value: "¡Ven con tu mejor traje!",
  },
];

const otherDetails = [
 {
    icon: Award,
    title: "Premios",
    value: "Gana grandes premios",
  },
  {
    icon: Music,
    title: "Bandas Sorpresa",
    value: "Música en vivo",
  },
]

export default function DetailsSection() {
  return (
    <section id="detalles" className="py-20 sm:py-32 bg-black">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
            <h2 className="font-headline text-4xl sm:text-5xl md:text-7xl text-primary drop-shadow-[0_2px_10px_hsl(var(--primary)/0.6)]">Detalles del Evento</h2>
            <p className="mt-4 text-lg text-muted-foreground">Diversión garantizada en la noche más oscura.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {details.map((detail, index) => (
            <Card key={index} className="bg-card border-primary/20 hover:border-accent hover:shadow-lg hover:shadow-accent/20 transition-all duration-300 transform hover:-translate-y-2 group hover:scale-105">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">{detail.title}</CardTitle>
                <detail.icon className="h-6 w-6 text-accent group-hover:animate-pulse" />
              </CardHeader>
              <CardContent>
                <div className="text-xl sm:text-2xl font-bold text-primary-foreground">{detail.value}</div>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-8 mt-8 max-w-4xl mx-auto">
          {otherDetails.map((detail, index) => (
             <Card key={index} className="bg-card border-primary/20 hover:border-accent hover:shadow-lg hover:shadow-accent/20 transition-all duration-300 transform hover:-translate-y-2 group hover:scale-105">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">{detail.title}</CardTitle>
                <detail.icon className="h-6 w-6 text-accent group-hover:animate-pulse" />
              </CardHeader>
              <CardContent>
                <div className="text-xl sm:text-2xl font-bold text-primary-foreground">{detail.value}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

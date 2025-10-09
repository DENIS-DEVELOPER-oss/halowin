import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, Clock, MapPin, Ghost } from "lucide-react";

const details = [
  {
    icon: Calendar,
    title: "Fecha",
    value: "Sábado, 29 de Octubre",
  },
  {
    icon: Clock,
    title: "Hora",
    value: "A partir de las 9:00 PM",
  },
  {
    icon: MapPin,
    title: "Lugar",
    value: "La Mansión Embrujada, Calle Falsa 123",
  },
  {
    icon: Ghost,
    title: "Código de Vestimenta",
    value: "Tu disfraz más aterrador",
  },
];

export default function DetailsSection() {
  return (
    <section id="detalles" className="py-20 sm:py-32 bg-black">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
            <h2 className="font-headline text-5xl md:text-6xl text-primary">Detalles del Evento</h2>
            <p className="mt-4 text-lg text-muted-foreground">No te pierdas ni un solo detalle de esta noche macabra.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {details.map((detail, index) => (
            <Card key={index} className="bg-card border-primary/20 hover:border-primary hover:shadow-lg hover:shadow-primary/20 transition-all duration-300 transform hover:-translate-y-2">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">{detail.title}</CardTitle>
                <detail.icon className="h-6 w-6 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-primary-foreground">{detail.value}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

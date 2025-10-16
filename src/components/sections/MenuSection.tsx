import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Beer, Sparkles, TestTube2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const drinks = [
  {
    category: "Pócimas",
    icon: TestTube2,
    items: [
      { name: "Pisco Sour Infernal", price: "S/ 15" },
      { name: "Chilcano de Ultratumba", price: "S/ 12" },
      { name: "Elixir de Vampiro", price: "S/ 18" },
      { name: "Veneno de Bruja", price: "S/ 15" },
    ],
  },
  {
    category: "Cervezas",
    icon: Beer,
    items: [
      { name: "Pilsen (Sangre de Humano)", price: "S/ 10" },
      { name: "Cusqueña (Lágrimas de Demonio)", price: "S/ 12" },
      { name: "Heineken (Agua del Inframundo)", price: "S/ 14" },
    ],
  },
];

const combos = [
  {
    name: "Ruskaya Inicial",
    description: "1 Ruskaya + 1 Gaseosa o Tampico + 2 Chupetines Globo Pop (o cigarrillos). Incluye 2 entradas gratuitas.",
    price: "S/ 85",
  },
  {
    name: "Medellin Inicial",
    description: "1 Medellin + 1 Gaseosa + 2 Chupetines Globo Pop (o cigarrillos). Incluye 2 entradas gratuitas.",
    price: "S/ 95",
  },
  {
    name: "Red Label Inicial",
    description: "1 Red Label + 1 Gaseosa o Agua + Hielo + 2 Chupetines Globo Pop (o cigarrillos). Incluye 2 entradas gratuitas.",
    price: "S/ 130",
  },
  {
    name: "Black Label Inicial",
    description: "1 Black Label + 1 Gaseosa o Agua + Hielo + 2 Chupetines Globo Pop (o cigarrillos). Incluye 2 entradas gratuitas.",
    price: "S/ 180",
  },
];

const WHATSAPP_NUMBER = "51930789609";

export default function MenuSection() {
  return (
    <section id="menu" className="py-20 sm:py-32 bg-background border-y-2 border-primary/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-headline text-5xl md:text-7xl text-primary-foreground drop-shadow-[0_2px_8px_hsl(var(--foreground)/0.3)]">Menú y Combos</h2>
          <p className="mt-4 text-lg text-muted-foreground">Elixir para las almas oscuras.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Drinks Column */}
          <div className="space-y-8">
            {drinks.map((category, index) => (
              <Card key={index} className="bg-card border-primary/20 hover:border-accent transition-all duration-300 transform hover:scale-105 group">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3 text-3xl font-headline text-accent">
                    <category.icon className="h-7 w-7 group-hover:animate-spin" />
                    {category.category}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-4">
                    {category.items.map((item, itemIndex) => (
                      <li key={itemIndex} className="p-3 rounded-lg bg-black/30 border border-primary/10 hover:bg-primary/10 transition-colors duration-200">
                        <div className="flex justify-between items-baseline">
                          <span className="text-primary-foreground text-lg">{item.name}</span>
                          <span className="font-bold text-primary text-xl">{item.price}</span>
                        </div>
                        <Button asChild size="sm" className="mt-2 bg-primary/60 hover:bg-accent transition-all duration-300 transform hover:scale-105 shadow-md shadow-primary/20 text-xs">
                          <Link href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hola,%20quisiera%20pedir%20un(a)%20${encodeURIComponent(item.name)}.`} target="_blank">
                            Pedir
                          </Link>
                        </Button>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Combos Column */}
          <div className="space-y-8">
             <Card className="bg-card border-primary/20 hover:border-accent transition-all duration-300 h-full transform hover:scale-105 group">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3 text-3xl font-headline text-accent">
                    <Sparkles className="h-7 w-7 group-hover:animate-ping" />
                    Combos Especiales
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {combos.map((combo, index) => (
                    <div key={index} className="p-4 rounded-lg bg-black/30 border border-primary/10 hover:bg-primary/10 transition-all duration-300 transform hover:scale-105">
                      <div className="flex justify-between items-baseline">
                        <h4 className="font-bold text-xl text-primary-foreground">{combo.name}</h4>
                        <p className="font-bold text-2xl text-accent">{combo.price}</p>
                      </div>
                      <CardDescription className="text-muted-foreground mt-1">{combo.description}</CardDescription>
                       <Button asChild size="sm" className="mt-4 bg-primary/80 hover:bg-accent transition-all duration-300 transform hover:scale-105 shadow-lg shadow-primary/30 text-xs">
                        <Link href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hola,%20quisiera%20pedir%20el%20${encodeURIComponent(combo.name)}.`} target="_blank">
                          Pedir
                        </Link>
                      </Button>
                    </div>
                  ))}
                </CardContent>
              </Card>
          </div>
        </div>
      </div>
    </section>
  );
}

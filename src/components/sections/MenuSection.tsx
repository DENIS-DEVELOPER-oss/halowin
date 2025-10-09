import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { GlassWater, Beer, Sparkles } from "lucide-react";

const drinks = [
  {
    category: "Cervezas",
    icon: Beer,
    items: [
      { name: "Pilsen", price: "S/ 10" },
      { name: "Cusqueña", price: "S/ 12" },
      { name: "Heineken", price: "S/ 14" },
    ],
  },
  {
    category: "Tragos Cortos",
    icon: GlassWater,
    items: [
      { name: "Pisco Sour", price: "S/ 15" },
      { name: "Chilcano", price: "S/ 12" },
      { name: "Cuba Libre", price: "S/ 18" },
      { name: "Vodka con Naranja", price: "S/ 15" },
    ],
  },
];

const combos = [
  {
    name: "Combo Vampiro",
    description: "1 Botella de Ron + Gaseosa + Hielo",
    price: "S/ 100",
  },
  {
    name: "Combo Zombie",
    description: "1 Botella de Vodka + Jugo de Naranja + Hielo",
    price: "S/ 120",
  },
  {
    name: "Combo Fantasma",
    description: "6 Cervezas (Pilsen o Cusqueña)",
    price: "S/ 50",
  },
];

export default function MenuSection() {
  return (
    <section id="menu" className="py-20 sm:py-32 bg-background border-y-2 border-primary/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-headline text-5xl md:text-6xl text-primary-foreground">Menú y Combos</h2>
          <p className="mt-4 text-lg text-muted-foreground">Elixir para las almas oscuras.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Drinks Column */}
          <div className="space-y-8">
            {drinks.map((category, index) => (
              <Card key={index} className="bg-card border-primary/20 hover:border-primary transition-all duration-300">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3 text-2xl font-headline text-primary">
                    <category.icon className="h-6 w-6" />
                    {category.category}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {category.items.map((item, itemIndex) => (
                      <li key={itemIndex} className="flex justify-between text-primary-foreground">
                        <span>{item.name}</span>
                        <span className="font-bold">{item.price}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Combos Column */}
          <div className="space-y-8">
             <Card className="bg-card border-primary/20 hover:border-primary transition-all duration-300 h-full">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3 text-2xl font-headline text-primary">
                    <Sparkles className="h-6 w-6" />
                    Combos Especiales
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {combos.map((combo, index) => (
                    <div key={index} className="p-4 rounded-lg bg-black/30 border border-primary/10">
                      <div className="flex justify-between items-baseline">
                        <h4 className="font-bold text-lg text-primary-foreground">{combo.name}</h4>
                        <p className="font-bold text-xl text-accent">{combo.price}</p>
                      </div>
                      <CardDescription className="text-muted-foreground mt-1">{combo.description}</CardDescription>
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

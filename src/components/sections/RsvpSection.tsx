'use client';

import { useActionState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useToast } from "@/hooks/use-toast";
import { submitRsvp } from '@/app/actions';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { PartyPopper } from 'lucide-react';

const RsvpSchema = z.object({
  name: z.string().min(2, { message: "El nombre debe tener al menos 2 caracteres." }),
  email: z.string().email({ message: "Por favor, introduce un email válido." }),
  guests: z.coerce.number().int().min(1, { message: "Debes incluir al menos 1 asistente." }).max(10, { message: "Para más de 10 asistentes, contáctanos directamente." }),
});

type RsvpFormValues = z.infer<typeof RsvpSchema>;

export default function RsvpSection() {
  const { toast } = useToast();
  const [state, formAction] = useActionState(submitRsvp, { message: null, errors: {} });

  const form = useForm<RsvpFormValues>({
    resolver: zodResolver(RsvpSchema),
    defaultValues: {
      name: '',
      email: '',
      guests: 1,
    },
  });

  useEffect(() => {
    if (state.message && Object.keys(state.errors).length === 0) {
      toast({
        title: "¡Confirmado!",
        description: state.message,
        action: <PartyPopper className="text-foreground" />,
      });
      form.reset();
    } else if (state.message && Object.keys(state.errors).length > 0) {
      toast({
        variant: 'destructive',
        title: 'Error de validación',
        description: state.message,
      });
    }
  }, [state, toast, form]);

  return (
    <section id="entradas" className="py-20 sm:py-32 bg-black">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-2xl">
        <Card className="border-primary/50 shadow-lg shadow-primary/20">
          <CardHeader className="text-center">
            <CardTitle className="font-headline text-5xl text-primary">Compra tu Entrada</CardTitle>
            <CardDescription className="text-lg pt-2 text-muted-foreground">Preventa: S/ 15.00 | En puerta: S/ 20.00</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form action={formAction} className="space-y-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Nombre Completo</FormLabel>
                      <FormControl>
                        <Input placeholder="Tu nombre y apellido" {...field} className="bg-input border-primary/30 focus:border-accent focus:ring-accent" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Correo Electrónico</FormLabel>
                      <FormControl>
                        <Input type="email" placeholder="tu.email@ejemplo.com" {...field} className="bg-input border-primary/30 focus:border-accent focus:ring-accent" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="guests"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Número de Entradas</FormLabel>
                      <FormControl>
                        <Input type="number" min="1" max="10" {...field} className="bg-input border-primary/30 focus:border-accent focus:ring-accent" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" className="w-full bg-primary text-primary-foreground hover:bg-accent text-lg py-6" disabled={form.formState.isSubmitting}>
                  Reservar Entradas
                </Button>
              </form>
            </Form>
          </CardContent>
          <CardFooter className='flex-col gap-2 text-center text-sm text-muted-foreground'>
             <p>Completa el pago contactándonos por WhatsApp o Yape:</p>
             <p className='font-bold text-lg text-primary-foreground'>+51 930 789 609</p>
          </CardFooter>
        </Card>
      </div>
    </section>
  );
}

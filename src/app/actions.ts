'use server';

import { z } from 'zod';

const RsvpSchema = z.object({
  name: z.string().min(2, { message: "El nombre debe tener al menos 2 caracteres." }),
  email: z.string().email({ message: "Por favor, introduce un email válido." }),
  guests: z.coerce.number().int().min(1, { message: "Debes incluir al menos 1 asistente." }).max(10, { message: "Para más de 10 asistentes, contáctanos directamente." }),
});

export async function submitRsvp(prevState: any, formData: FormData) {
  const validatedFields = RsvpSchema.safeParse({
    name: formData.get('name'),
    email: formData.get('email'),
    guests: formData.get('guests'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Error en los datos. Por favor, revisa el formulario.',
    };
  }

  console.log('RSVP Received:', validatedFields.data);

  return {
    message: `¡Gracias, ${validatedFields.data.name}! Tu RSVP ha sido recibido.`,
    errors: {},
  };
}

"use client";
import { useRouter } from "next/navigation";
// ✅ IMPORTAMOS LOS COMPONENTES REUTILIZABLES
import { Button, Card, Heading, Text } from "@/components/ui";
import { buttonVariants } from "@/constant/styles";

export default function Home() {
  const router = useRouter();
  return (
    <div className="p-8 space-y-6">
      {/* ✅ USANDO COMPONENTE DE HEADING */}
      <Heading level={1}>¡Bienvenido a la Barbería!</Heading>

      {/* ✅ USANDO COMPONENTE DE TEXTO */}
      <Text size="large">
        El mejor lugar para tu corte de cabello y cuidado personal.
      </Text>

      {/* ✅ USANDO TARJETA */}
      <Card variant="default">
        <Heading level={3}>Nuestros Servicios</Heading>
        <Text>Cortes modernos, afeitado tradicional y mucho más.</Text>

        {/* ✅ BOTONES CON DIFERENTES VARIANTES - SIN ESCRIBIR CLASES CSS */}
        <div className="flex gap-4 mt-4">
          <Button
            variant="primary"
            onClick={() => router.push("/about")}
          >
            Conoce Más
          </Button>

          <Button
            variant="outline"
            onClick={() => alert("¡Reserva tu cita!")}
          >
            Reservar Cita
          </Button>

          <Button
            variant="success"
            onClick={() => alert("¡Ofertas especiales!")}
          >
            Ver Ofertas
          </Button>
        </div>
      </Card>

      {/* ✅ EJEMPLO CON VARIANTE DIRECTA (sin componente) */}
      <button
        className={buttonVariants.accent}
        onClick={() => alert("Usando variante directa")}
      >
        Botón con Variante Directa
      </button>
    </div>
  );
}

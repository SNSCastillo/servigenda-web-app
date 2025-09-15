"use client";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { HeadingDark } from "@/components/ui/HeadingDark";
import { HeadingLight } from "@/components/ui/HeadingLight";
import { TextDark } from "@/components/ui/TextDark";
import { TextLight } from "@/components/ui/TextLight";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { buttonVariants } from "@/components/ui/const/buttonVariants.style";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  return (
    <div className="min-h-screen transition-colors duration-300 dark:bg-gray-900 dark:text-gray-100">
      {/* Header con toggle de tema */}
      <header className="flex justify-between items-center p-6 border-b dark:bg-gray-900 dark:text-gray-100">
        <HeadingDark
          level={1}
        >
          Barbería App
        </HeadingDark>
        <ThemeToggle />
      </header>

      {/* Contenido principal */}
      <main className="p-8 space-y-8">
        <section className="text-center space-y-4">
          <HeadingDark level={2}>
            Bienvenido a la Mejor Barbería
          </HeadingDark>
          <TextDark size="large">
            El mejor lugar para tu corte de cabello y cuidado personal.
            Descubre nuestros servicios profesionales en un ambiente moderno y relajante.
          </TextDark>
        </section>

        {/* Cards de servicios */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card variant="primary">
            <HeadingLight
              level={2}
            >
              Cortes Modernos
            </HeadingLight>
            <TextLight
              size="medium"
            >
              Estilos actuales y tendencias que se adaptan a tu personalidad.
            </TextLight>
            <Button
              variant="primary"
              onClick={() => alert("¡Reserva tu corte!")}
              className="w-full cursor-pointer"
            >
              Reservar Corte
            </Button>
          </Card>

          <Card variant="default">
            <HeadingDark level={3}>
              Afeitado Tradicional
            </HeadingDark>
            <TextDark>
              Experiencia clásica con navaja y técnicas tradicionales.
            </TextDark>
            <Button
              variant="secondary"
              onClick={() => alert("¡Agenda tu afeitado!")}
              className="w-full cursor-pointer"
            >
              Agendar Afeitado
            </Button>
          </Card>

          <Card variant="outlined">
            <HeadingDark level={3}>
              Cuidado de Barba
            </HeadingDark>
            <TextDark>
              Arreglo, perfilado y mantenimiento profesional de tu barba.
            </TextDark>
            <Button
              variant="accent"
              onClick={() => alert("¡Cuida tu barba!")}
              className="w-full cursor-pointer"
            >
              Cuidar Barba
            </Button>
          </Card>
        </section>

        {/* Sección de ofertas */}
        <section>
          <Card variant="outlined">
            <HeadingDark level={3}>
              Ofertas Especiales
            </HeadingDark>
            <TextDark className="mb-6">
              Aprovecha nuestras promociones y descuentos exclusivos.
            </TextDark>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                variant="success"
                onClick={() => alert("¡Ofertas especiales!")}
                className="cursor-pointer"
              >
                Ver Ofertas
              </Button>

              <Button
                variant="outline"
                onClick={() => alert("¡Programa de lealtad!")}
                className="cursor-pointer"
              >
                Programa de Lealtad
              </Button>
            </div>
          </Card>
        </section>

        {/* Botón de ejemplo con variante directa */}
        <section className="text-center">
          <button
            className={buttonVariants.success}
            onClick={() => router.push("/about")}
          >
            Botón con Variante Directa que nos lleva al about
          </button>
        </section>
      </main>
    </div>
  );
}

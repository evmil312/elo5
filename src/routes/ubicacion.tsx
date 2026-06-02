import { createFileRoute } from "@tanstack/react-router";
import { MapPin, Clock, Phone } from "lucide-react";

export const Route = createFileRoute("/ubicacion")({
  head: () => ({
    meta: [
      { title: "Ubicación · Elochos" },
      { name: "description", content: "Encuéntranos en el centro de la ciudad. Horarios, dirección y mapa." },
      { property: "og:title", content: "Ubicación · Elochos" },
    ],
  }),
  component: Ubicacion,
});

function Ubicacion() {
  return (
    <>
      <section className="grid lg:grid-cols-2 border-b-2 border-foreground">
        <div className="bg-primary px-6 py-16 lg:px-16 flex items-center">
          <div>
            <p className="font-display uppercase tracking-widest text-sm text-secondary mb-3">Visítanos</p>
            <h1 className="text-5xl md:text-7xl uppercase mb-8">¿Dónde nos encuentras?</h1>

            <div className="space-y-5 text-foreground">
              <div className="flex gap-3">
                <MapPin className="shrink-0 text-secondary" />
                <div>
                  <h3 className="font-display uppercase text-sm mb-1">Dirección</h3>
                  <p className="text-foreground/80">Av Óscar Pérez Escobosa 10<br />Real del Valle, 82124 Mazatlán, Sin.</p>
                </div>
              </div>
              <div className="flex gap-3">
                <Clock className="shrink-0 text-secondary" />
                <div>
                  <h3 className="font-display uppercase text-sm mb-1">Horarios</h3>
                  <p className="text-foreground/80">Martes 9:30 am en Colegio Remington</p>
                </div>
              </div>
              <div className="flex gap-3">
                <Phone className="shrink-0 text-secondary" />
                <div>
                  <h3 className="font-display uppercase text-sm mb-1">Pedidos</h3>
                  <p className="text-foreground/80">+52 55 1234 5678</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-secondary min-h-[400px] lg:min-h-0">
          <iframe
            title="Ubicación Elochos"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d12328.369009761283!2d-106.41858316545529!3d23.270508177122863!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8698ad23873f5e35%3A0x8af2fbb7fe4e017b!2sColegio%20Remington!5e0!3m2!1ses-419!2smx!4v1780364447557!5m2!1ses-419!2smx"
            className="w-full h-full min-h-[400px] border-0"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </>
  );
}

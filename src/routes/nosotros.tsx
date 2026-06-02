import { createFileRoute } from "@tanstack/react-router";
import elote from "@/assets/nosotros.jpeg";

export const Route = createFileRoute("/nosotros")({
  head: () => ({
    meta: [
      { title: "Nosotros · Elochos" },
      { name: "description", content: "Conoce la historia de Elochos: una familia, una receta y mucho amor por el maíz." },
      { property: "og:title", content: "Nosotros · Elochos" },
    ],
  }),
  component: Nosotros,
});

function Nosotros() {
  return (
    <>
      <section className="grid lg:grid-cols-2 border-b-2 border-foreground">
        <div className="bg-primary px-6 py-16 lg:px-16 flex items-center">
          <div className="max-w-xl">
            <p className="font-display uppercase tracking-widest text-sm text-secondary mb-3">Nuestra historia</p>
            <h1 className="text-5xl md:text-7xl uppercase mb-6">De nuestro barril a tu mesa.</h1>
            <p className="text-xl font-semibold text-foreground leading-relaxed mb-4 text-justify">
              Todo comienza con la idea de vender elotes ya que nos dimos cuenta de que era la mejor opción basándonos en el consumo general del Colegio Remington. La idea principal comenzó en octubre del año 2025, durante el mes de las misiones al ver que, en la mayoría de las ventas, siempre había elotes y se vendían muy bien.
            </p>
            <p className="text-xl font-semibold text-foreground leading-relaxed text-justify">
              El nombre de nuestra empresa lo elegimos a partir de una lluvia de ideas durante la clase de administración, buscamos un nombre creativo, inolvidable y divertido, y así fue como nació "ELOCHOS". Representa un símbolo de la nostalgia al recordar la infancia que tuvimos al comer elotes mientras veíamos el Chavo del Ocho.
            </p>
          </div>
        </div>
        <div className="bg-secondary">
          <img src={elote} alt="Elote artesanal" loading="lazy" width={1024} height={1024} className="h-full w-full object-cover" />
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-20 grid md:grid-cols-3 gap-8">
        {[
          { n: "01", t: "Visión", d: "Convertirnos en el puesto de esquites más reconocido y querido del puerto de Mazatlán, destacándonos por nuestro sabor innovador, calidad, creatividad y excelente atención." },
          { n: "02", t: "Misión", d: "Preparar esquites, Cheelochos y tostilcochos super ricos, usando ingredientes frescos y llenos de sabor, dándole un giro divertido a cada esquite con el stiker de un famoso en el vaso que hagan reír y sorprendan." },
          { n: "03", t: "Valores", d: "En Elochos creemos que un buen elote puede alegrarle el día a cualquiera. Valoramos la limpieza, el respeto, la honestidad, el trabajo en equipo, la innovación y la creatividad manteniendo ese sabor auténtico y callejero que representa a Mazatlán." },
        ].map((b) => (
          <div key={b.n} className="bg-card border-2 border-foreground rounded-2xl p-6 shadow-[6px_6px_0_0_var(--color-foreground)]">
            <p className="font-display text-5xl text-secondary mb-3">{b.n}</p>
            <h3 className="text-xl uppercase mb-2">{b.t}</h3>
            <p className="text-muted-foreground text-justify">{b.d}</p>
          </div>
        ))}
      </section>
    </>
  );
}

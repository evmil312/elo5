import { createFileRoute, Link } from "@tanstack/react-router";
import heroImg from "@/assets/nosotros.jpeg";
import { ProductCard } from "@/components/ProductCard";
import { products } from "@/data/products";

const marqueeStyles = `
  @keyframes marquee {
    0% {
      transform: translateX(0);
    }
    100% {
      transform: translateX(-50%);
    }
  }
  
  .marquee-container {
    animation: marquee 20s linear infinite;
  }
  
  .marquee-container:hover {
    animation-play-state: paused;
  }
`;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Elochos · Elotes y esquites artesanales" },
      { name: "description", content: "Los elotes y esquites más sabrosos de la ciudad. Receta familiar, ingredientes frescos." },
      { property: "og:title", content: "Elochos · Elotes y esquites artesanales" },
      { property: "og:image", content: heroImg },
    ],
  }),
  component: Home,
});

function Home() {
  const featured = products.slice(0, 3);
  return (
    <>
      {/* HERO – split screen */}
      <section className="grid lg:grid-cols-2 min-h-[calc(100vh-4rem)] border-b-2 border-foreground">
        <div className="bg-primary flex items-center px-6 py-16 lg:px-16 relative overflow-hidden">
          <div className="absolute -top-20 -left-20 h-72 w-72 rounded-full bg-secondary/30 blur-3xl" />
          <div className="relative max-w-xl">
            <span className="inline-block bg-foreground text-background font-display text-xs italic tracking-widest px-3 py-1 rounded-full mb-6">
              "El sabor de la fama en cada grano"
            </span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl uppercase text-foreground mb-6">
              Elotes que <span className="text-secondary">enamoran</span>.
            </h1>
            <p className="text-lg text-foreground/80 mb-8 max-w-md leading-relaxed">
              En Elochos celebramos el sabor del maíz con recetas tradicionales,
              ingredientes frescos y mucho cariño en cada producto.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/productos"
                className="inline-flex items-center justify-center bg-foreground text-background font-display uppercase tracking-wide px-6 py-3 rounded-full hover:bg-secondary transition-colors"
              >
                Ver el menú
              </Link>
              <Link
                to="/ubicacion"
                className="inline-flex items-center justify-center bg-background text-foreground border-2 border-foreground font-display uppercase tracking-wide px-6 py-3 rounded-full hover:bg-foreground hover:text-background transition-colors"
              >
                ¿Dónde estamos?
              </Link>
            </div>
          </div>
        </div>
        <div className="bg-secondary relative overflow-hidden">
          <img
            src={heroImg}
            alt="Elote mexicano con queso, chile y limón"
            width={1280}
            height={1280}
            className="h-full w-full object-cover"
          />
            <div className="absolute bottom-6 right-6 bg-background border-2 border-foreground rounded-2xl px-4 py-3 font-display uppercase text-sm shadow-[6px_6px_0_0_var(--color-foreground)]">
              Desde $70
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="flex items-end justify-between flex-wrap gap-4 mb-10">
          <div>
            <p className="font-display uppercase text-secondary text-sm tracking-widest mb-2">Nuestro menú</p>
            <h2 className="text-4xl md:text-5xl uppercase">Los más pedidos</h2>
          </div>
          <Link to="/productos" className="font-display uppercase text-sm underline underline-offset-4">Ver todos →</Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      {/* STRIP – Marquee Animation */}
      <section className="bg-foreground text-background py-8 overflow-hidden">
        <style>{marqueeStyles}</style>
        <div className="marquee-container flex gap-8 whitespace-nowrap font-display uppercase text-2xl md:text-3xl tracking-widest">
          <span className="flex items-center gap-8 flex-shrink-0">
            <span className="text-primary text-4xl">★</span> Elochos <span className="text-secondary text-4xl">★</span> Chelochos <span className="text-primary text-4xl">★</span> Tostieloschos
          </span>
          <span className="flex items-center gap-8 flex-shrink-0">
            <span className="text-primary text-4xl">★</span> Elochos <span className="text-secondary text-4xl">★</span> Chelochos <span className="text-primary text-4xl">★</span> Tostieloschos
          </span>
          <span className="flex items-center gap-8 flex-shrink-0">
            <span className="text-primary text-4xl">★</span> Elochos <span className="text-secondary text-4xl">★</span> Chelochos <span className="text-primary text-4xl">★</span> Tostieloschos
          </span>
          <span className="flex items-center gap-8 flex-shrink-0">
            <span className="text-primary text-4xl">★</span> Elochos <span className="text-secondary text-4xl">★</span> Chelochos <span className="text-primary text-4xl">★</span> Tostieloschos
          </span>
        </div>
      </section>
    </>
  );
}

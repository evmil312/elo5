import { createFileRoute } from "@tanstack/react-router";
import { ProductCard } from "@/components/ProductCard";
import { products, toppings } from "@/data/products";

const styles = `
  @keyframes fadeInScale {
    from {
      opacity: 0;
      transform: scale(0.9);
    }
    to {
      opacity: 1;
      transform: scale(1);
    }
  }
  
  .topping-item {
    animation: fadeInScale 0.5s ease-out;
  }
  
  .topping-item:nth-child(1) { animation-delay: 0.05s; }
  .topping-item:nth-child(2) { animation-delay: 0.1s; }
  .topping-item:nth-child(3) { animation-delay: 0.15s; }
  .topping-item:nth-child(4) { animation-delay: 0.2s; }
  .topping-item:nth-child(5) { animation-delay: 0.25s; }
  .topping-item:nth-child(6) { animation-delay: 0.3s; }
  .topping-item:nth-child(7) { animation-delay: 0.35s; }
  .topping-item:nth-child(8) { animation-delay: 0.4s; }
  .topping-item:nth-child(9) { animation-delay: 0.45s; }
  .topping-item:nth-child(10) { animation-delay: 0.5s; }
`;

export const Route = createFileRoute("/productos")({
  head: () => ({
    meta: [
      { title: "Productos · Elochos" },
      { name: "description", content: "Todo nuestro menú: elotes, esquites y antojitos artesanales." },
      { property: "og:title", content: "Productos · Elochos" },
    ],
  }),
  component: Productos,
});

function Productos() {
  return (
    <>
      <section className="grid lg:grid-cols-2 border-b-2 border-foreground">
        <div className="bg-secondary text-secondary-foreground px-6 py-16 lg:px-16 flex items-center">
          <div>
            <p className="font-display uppercase tracking-widest text-sm mb-3">El menú</p>
            <h1 className="text-5xl md:text-7xl uppercase">Nuestros productos</h1>
          </div>
        </div>
        <div className="bg-primary px-6 py-16 lg:px-16 flex items-center">
          <p className="text-lg leading-relaxed text-foreground max-w-md">
            Cada receta se prepara al momento con maíz fresco, quesos premium y toppings irresistibles. Desde el clásico esquite hasta nuestros chelochos cargados de sabor. ¡Descubre tu favorito!
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      <section className="border-t-2 border-foreground py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12">
            <p className="font-display uppercase tracking-widest text-sm text-primary mb-3">Personaliza tu orden</p>
            <h2 className="text-4xl md:text-5xl uppercase font-display mb-4">Nuestros Toppings</h2>
            <p className="text-foreground/80 max-w-lg">Elige entre nuestros deliciosos toppings para personalizar tu elote favorito.</p>
          </div>
          
          <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
            <style>{styles}</style>
            {toppings.map((topping) => (
              <div key={topping.id} className="topping-item flex flex-col items-center">
                <div className="w-full aspect-square bg-secondary rounded-lg border-2 border-foreground flex items-center justify-center mb-3 overflow-hidden p-3 hover:scale-110 hover:shadow-lg transition-transform duration-300 cursor-pointer">
                  {topping.image ? (
                    <img src={topping.image} alt={topping.name} className="w-full h-full object-contain" />
                  ) : (
                    <div className="text-center text-foreground/50">
                      <div className="text-4xl">📷</div>
                    </div>
                  )}
                </div>
                <h3 className="font-display uppercase text-sm text-center text-foreground">{topping.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

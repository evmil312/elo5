import type { Product } from "@/data/products";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group bg-card border-2 border-foreground rounded-2xl overflow-hidden transition-transform hover:-translate-y-1 hover:shadow-[8px_8px_0_0_var(--color-foreground)]">
      <div className="aspect-square overflow-hidden bg-primary relative">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          width={1024}
          height={1024}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {product.tag && (
          <span className="absolute top-3 left-3 bg-secondary text-secondary-foreground font-display text-xs uppercase tracking-wide px-3 py-1 rounded-full">
            {product.tag}
          </span>
        )}
      </div>
      <div className="p-5">
        <div className="flex items-start justify-between gap-3 mb-2">
          <h3 className="text-xl">{product.name}</h3>
          <span className="font-display text-lg text-secondary shrink-0">{product.price}</span>
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed">{product.description}</p>
      </div>
    </article>
  );
}

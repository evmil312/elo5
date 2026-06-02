import { Link, Outlet } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X, Facebook, Instagram, Music2, MessageCircle } from "lucide-react";
import { Toaster } from "@/components/ui/sonner";
import logo from "@/assets/elochoslogo.png";


const nav = [
  { to: "/", label: "Inicio" },
  { to: "/productos", label: "Productos" },
  { to: "/nosotros", label: "Nosotros" },
  { to: "/ubicacion", label: "Ubicación" },
  { to: "/contacto", label: "Contacto" },
] as const;

export function SiteLayout() {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <header className="sticky top-0 z-50 bg-background/90 backdrop-blur border-b-2 border-foreground">
        <div className="mx-auto max-w-7xl px-6 h-28 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3" aria-label="Elochos - Inicio">
            <img src={logo} alt="Elochos" className="h-32 w-auto drop-shadow-md" />
          </Link>


          <nav className="hidden md:flex items-center gap-1">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                activeOptions={{ exact: n.to === "/" }}
                className="px-4 py-2 font-display text-sm uppercase tracking-wide text-foreground hover:bg-primary rounded-md transition-colors data-[status=active]:bg-foreground data-[status=active]:text-background"
              >
                {n.label}
              </Link>
            ))}
          </nav>

          <button className="md:hidden p-2" onClick={() => setOpen(!open)} aria-label="Menú">
            {open ? <X /> : <Menu />}
          </button>
        </div>
        {open && (
          <nav className="md:hidden border-t border-border bg-background">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                activeOptions={{ exact: n.to === "/" }}
                onClick={() => setOpen(false)}
                className="block px-6 py-3 font-display uppercase text-sm border-b border-border data-[status=active]:bg-primary"
              >
                {n.label}
              </Link>
            ))}
          </nav>
        )}
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="bg-foreground text-background mt-20">
        <div className="mx-auto max-w-7xl px-6 py-12 grid gap-8 md:grid-cols-3">
          <div>
            <img src={logo} alt="Elochos" className="h-28 w-auto mb-3" />
            <p className="text-background/70 text-sm">"El sabor de la fama en cada grano."</p>
          </div>

          <div>
            <h4 className="text-sm uppercase mb-3 text-primary">Visítanos</h4>
            <p className="text-background/70 text-sm">Av Óscar Pérez Escobosa 10, Real del Valle, 82124 Mazatlán, Sin.</p>
          </div>
          <div>
            <h4 className="text-sm uppercase mb-3 text-primary">Contacto</h4>
            <div className="flex flex-col gap-2">
              <a href="https://www.facebook.com/profile.php?id=61562919884570&sk=about" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-background/70 hover:text-background hover:underline transition-colors">
                <Facebook size={18} />
                <span className="text-sm">Facebook</span>
              </a>
              <a href="https://www.instagram.com/elochos__/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-background/70 hover:text-background hover:underline transition-colors">
                <Instagram size={18} />
                <span className="text-sm">Instagram</span>
              </a>
              <a href="https://www.tiktok.com/@elochos3?is_from_webapp=1&sender_device=pc" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-background/70 hover:text-background hover:underline transition-colors">
                <Music2 size={18} />
                <span className="text-sm">TikTok</span>
              </a>
              <a href="https://wa.me/5215512345678" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-background/70 hover:text-background hover:underline transition-colors">
                <MessageCircle size={18} />
                <span className="text-sm">WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-background/10 py-4 text-center text-xs text-background/50">
          © {new Date().getFullYear()} Elochos. "El sabor de la fama en cada grano."
        </div>
      </footer>
      <Toaster />
    </div>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { Facebook, Instagram, Music2, MessageCircle } from "lucide-react";

export const Route = createFileRoute("/contacto")({
  head: () => ({
    meta: [
      { title: "Contacto · Elochos" },
      { name: "description", content: "Escríbenos para pedidos, eventos o cualquier antojo." },
      { property: "og:title", content: "Contacto · Elochos" },
    ],
  }),
  component: Contacto,
});

function Contacto() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
    toast.success("¡Mensaje enviado! Te contactaremos pronto.");
    (e.target as HTMLFormElement).reset();
  }

  return (
    <section className="grid lg:grid-cols-2 min-h-[calc(100vh-4rem)] border-b-2 border-foreground">
      <div className="bg-secondary text-secondary-foreground px-6 py-16 lg:px-16 flex items-center">
        <div className="max-w-md">
          <p className="font-display uppercase tracking-widest text-sm mb-3">Hablemos</p>
          <h1 className="text-5xl md:text-7xl uppercase mb-6">Cuéntanos tu antojo.</h1>
          <p className="text-lg leading-relaxed opacity-90 mb-8">
            ¿Quieres organizar un evento, pedir a domicilio o solo decir hola? Estamos aquí para ti.
          </p>
          <div className="border-t border-secondary-foreground pt-6">
            <p className="font-display uppercase text-xs mb-4 opacity-75">Síguenos</p>
            <div className="flex flex-col gap-3">
              <a href="https://www.facebook.com/profile.php?id=61562919884570&sk=about" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:opacity-75 transition-opacity">
                <Facebook size={20} />
                <span className="text-sm">Facebook</span>
              </a>
              <a href="https://www.instagram.com/elochos__/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:opacity-75 transition-opacity">
                <Instagram size={20} />
                <span className="text-sm">Instagram</span>
              </a>
              <a href="https://www.tiktok.com/@elochos3?is_from_webapp=1&sender_device=pc" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:opacity-75 transition-opacity">
                <Music2 size={20} />
                <span className="text-sm">TikTok</span>
              </a>
              <a href="https://wa.me/5215512345678" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:opacity-75 transition-opacity">
                <MessageCircle size={20} />
                <span className="text-sm">WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-background px-6 py-16 lg:px-16 flex items-center">
        <form onSubmit={handleSubmit} className="w-full max-w-md space-y-5">
          <div>
            <label className="block font-display uppercase text-xs mb-2">Nombre</label>
            <input required name="nombre" className="w-full bg-background border-2 border-foreground rounded-lg px-4 py-3 outline-none focus:border-secondary" />
          </div>
          <div>
            <label className="block font-display uppercase text-xs mb-2">Email</label>
            <input required type="email" name="email" className="w-full bg-background border-2 border-foreground rounded-lg px-4 py-3 outline-none focus:border-secondary" />
          </div>
          <div>
            <label className="block font-display uppercase text-xs mb-2">Mensaje</label>
            <textarea required name="mensaje" rows={5} className="w-full bg-background border-2 border-foreground rounded-lg px-4 py-3 outline-none focus:border-secondary resize-none" />
          </div>
          <button
            type="submit"
            className="w-full bg-foreground text-background font-display uppercase tracking-wide px-6 py-4 rounded-full hover:bg-secondary transition-colors"
          >
            {sent ? "Enviado ✓" : "Enviar mensaje"}
          </button>
        </form>
      </div>
    </section>
  );
}

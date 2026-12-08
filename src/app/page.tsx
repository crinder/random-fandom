import Link from "next/link";
import { Play } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white selection:bg-fuchsia-500/30 overflow-hidden relative flex flex-col justify-center items-center">
      {/* Background gradients */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-fuchsia-900/30 via-black to-black -z-10" />

      {/* Glow effects */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-lg h-[300px] bg-fuchsia-600/20 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 flex flex-col items-center justify-center text-center z-10 relative">

        {/* Title */}
        <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-6 bg-clip-text text-transparent bg-gradient-to-br from-white via-fuchsia-200 to-fuchsia-600 drop-shadow-sm uppercase">
          Random Fandom
        </h1>

        {/* Description */}
        <p className="max-w-2xl text-lg text-zinc-300 mb-12 font-medium leading-relaxed">
          Una plataforma interactiva donde el conocimiento se pone a prueba. Participa en ruletas de categorías aleatorias, responde desafíos sobre tus franquicias favoritas y compite para ganar increíbles recompensas.
        </p>

        {/* Main Actions */}
        <div className="flex w-full max-w-xs mx-auto">
          <Link
            href="/game"
            className="flex-1 group flex items-center justify-center gap-3 bg-fuchsia-600 hover:bg-fuchsia-500 text-white px-8 py-4 rounded-2xl font-bold transition-all hover:scale-105 active:scale-95 shadow-[0_0_40px_-10px_rgba(192,38,211,0.6)] text-lg"
          >
            <Play className="w-5 h-5 fill-current group-hover:scale-110 transition-transform" />
            Ingresar
          </Link>
        </div>

      </div>
    </main>
  );
}

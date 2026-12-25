import Link from "next/link";

export default function NotFound() {
  return (
    <section className="py-24">
      <div className="wrap max-w-xl text-center">
        <span className="inline-flex rounded-full bg-[#efb98b] px-4 py-1 font-mono text-xs font-extrabold text-[#261811]">
          Error 404
        </span>
        <h1 className="mt-4 font-display text-4xl font-black text-[#261811]">
          Página no encontrada
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#593e31]">
          La guía o comparativa que buscas no está disponible o ha cambiado de ruta. Usa nuestra calculadora 3 en 1 o explora las categorías activas.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="rounded-full bg-[#261811] px-6 py-3 text-xs font-extrabold text-[#fbf4ec] hover:bg-[#3d281e]"
          >
            Volver al Inicio
          </Link>
          <Link
            href="/calculadora/"
            className="rounded-full border border-[#261811]/20 bg-white px-6 py-3 text-xs font-extrabold text-[#261811]"
          >
            Abrir Calculadora
          </Link>
        </div>
      </div>
    </section>
  );
}

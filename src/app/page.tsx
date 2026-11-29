import { connection } from "next/server";
import { Suspense } from "react";
import { BarraNavegacion } from "@/componentes/landing/BarraNavegacion";
import { LlamadoAccion } from "@/componentes/landing/LlamadoAccion";
import { Portada } from "@/componentes/landing/Portada";
import { SeccionComoFunciona } from "@/componentes/landing/SeccionComoFunciona";
import { SeccionProblema } from "@/componentes/landing/SeccionProblema";
import { SeccionTecnologia } from "@/componentes/landing/SeccionTecnologia";
import type { CategoriaEvento } from "@/dominio/tipos";
import { obtenerTodosLosEventos } from "@/servicios/servicioEventos";

/** Carga los datos reales en el servidor; va dentro de Suspense por requerir datos dinámicos. */
async function ContenidoConDatos() {
  await connection(); // datos en vivo: se resuelve en cada petición, no durante el build
  const { eventos } = await obtenerTodosLosEventos();

  const conteoPorCategoria: Partial<Record<CategoriaEvento, number>> = {};
  for (const evento of eventos) {
    conteoPorCategoria[evento.categoria] = (conteoPorCategoria[evento.categoria] ?? 0) + 1;
  }

  return (
    <>
      <Portada eventos={eventos} />
      <SeccionProblema conteoPorCategoria={conteoPorCategoria} />
    </>
  );
}

export default function PaginaInicio() {
  return (
    <main>
      <BarraNavegacion />
      <Suspense fallback={<div className="min-h-[100svh]" />}>
        <ContenidoConDatos />
      </Suspense>
      <SeccionComoFunciona />
      <SeccionTecnologia />
      <LlamadoAccion />
    </main>
  );
}

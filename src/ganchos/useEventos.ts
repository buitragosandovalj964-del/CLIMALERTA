"use client";

import { useEffect, useState } from "react";
import type { RespuestaEventos } from "@/dominio/tipos";

export function useEventos() {
  const [datos, setDatos] = useState<RespuestaEventos | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controlador = new AbortController();
    fetch("/api/eventos", { signal: controlador.signal })
      .then((respuesta) => {
        if (!respuesta.ok) throw new Error("No se pudieron cargar los eventos");
        return respuesta.json() as Promise<RespuestaEventos>;
      })
      .then(setDatos)
      .catch((causa: Error) => {
        if (causa.name !== "AbortError") setError(causa.message);
      });
    return () => controlador.abort();
  }, []);

  return { datos, error, cargando: !datos && !error };
}

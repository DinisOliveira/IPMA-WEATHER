export interface MunicipioLookup {
  nome: string;
  distrito: string;
  codigoine: number;
}

/**
 * Looks up a municipality by name via GeoAPI.pt (free, keyless, no CORS
 * issues). Returns null if not found (e.g. the name is a freguesia rather
 * than a município, or is misspelled) — callers should fall back to a
 * broader geocoder in that case.
 */
export async function lookupMunicipio(
  name: string,
  signal?: AbortSignal,
): Promise<MunicipioLookup | null> {
  const url = `https://json.geoapi.pt/municipio/${encodeURIComponent(name)}`;
  let res: Response;
  try {
    res = await fetch(url, { signal });
  } catch {
    return null;
  }
  if (!res.ok) return null;

  const json = (await res.json()) as {
    nome?: string;
    distrito?: string;
    codigoine?: number | string;
  };
  if (!json.codigoine || !json.nome) return null;

  return {
    nome: json.nome,
    distrito: json.distrito ?? "",
    codigoine: Number(json.codigoine),
  };
}

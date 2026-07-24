import type { Location } from "../types";

// Source: https://api.ipma.pt/open-data/distrits-islands.json
// District capitals + islands, plus a handful of extra IPMA forecast
// points (Sagres, Sines, Penhas Douradas, Portimão, Loulé, Guimarães).
export const LOCATIONS: Location[] = [
  { id: 1010500, name: "Aveiro", region: "Continente" },
  { id: 1020500, name: "Beja", region: "Continente" },
  { id: 1030300, name: "Braga", region: "Continente" },
  { id: 1030800, name: "Guimarães", region: "Continente" },
  { id: 1040200, name: "Bragança", region: "Continente" },
  { id: 1050200, name: "Castelo Branco", region: "Continente" },
  { id: 1060300, name: "Coimbra", region: "Continente" },
  { id: 1070500, name: "Évora", region: "Continente" },
  { id: 1080500, name: "Faro", region: "Continente" },
  { id: 1081505, name: "Sagres", region: "Continente" },
  { id: 1081100, name: "Portimão", region: "Continente" },
  { id: 1080800, name: "Loulé", region: "Continente" },
  { id: 1090700, name: "Guarda", region: "Continente" },
  { id: 1090821, name: "Penhas Douradas", region: "Continente" },
  { id: 1100900, name: "Leiria", region: "Continente" },
  { id: 1110600, name: "Lisboa", region: "Continente" },
  { id: 1121400, name: "Portalegre", region: "Continente" },
  { id: 1131200, name: "Porto", region: "Continente" },
  { id: 1141600, name: "Santarém", region: "Continente" },
  { id: 1151200, name: "Setúbal", region: "Continente" },
  { id: 1151300, name: "Sines", region: "Continente" },
  { id: 1160900, name: "Viana do Castelo", region: "Continente" },
  { id: 1171400, name: "Vila Real", region: "Continente" },
  { id: 1182300, name: "Viseu", region: "Continente" },
  { id: 2310300, name: "Funchal", region: "Madeira" },
  { id: 2320100, name: "Porto Santo", region: "Madeira" },
  { id: 3410100, name: "Vila do Porto", region: "Açores" },
  { id: 3420300, name: "Ponta Delgada", region: "Açores" },
  { id: 3430100, name: "Angra do Heroísmo", region: "Açores" },
  { id: 3440100, name: "Santa Cruz da Graciosa", region: "Açores" },
  { id: 3450200, name: "Velas", region: "Açores" },
  { id: 3460200, name: "Madalena", region: "Açores" },
  { id: 3470100, name: "Horta", region: "Açores" },
  { id: 3480200, name: "Santa Cruz das Flores", region: "Açores" },
  { id: 3490100, name: "Vila do Corvo", region: "Açores" },
];

const BY_ID = new Map(LOCATIONS.map((l) => [l.id, l]));

export function findLocation(id: number): Location | undefined {
  return BY_ID.get(id);
}

export const DEFAULT_LOCATION_ID = 1110600; // Lisboa

export const QUICK_PICK_NAMES = [
  "Lisboa",
  "Porto",
  "Faro",
  "Coimbra",
  "Funchal",
  "Ponta Delgada",
];

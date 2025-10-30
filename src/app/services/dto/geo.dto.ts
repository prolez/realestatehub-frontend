import { Geometry, SimpleGeometry } from "./geojson.dto";

export interface GeoDTO {
    nom: string;
    code: string;
    contour?: Geometry;
    centre?: SimpleGeometry;
    departement?: {
      nom: string;
      code: string;
    }
    slug: string;
    insee?: string;
}

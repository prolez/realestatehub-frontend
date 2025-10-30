import { ImageDTO } from "./image.dto";
import { LocationDTO } from "./location.dto";
import { PropertyDTO } from "./property.dto";

export interface ProgramDTO {
    id: number;
    title: string;
    title_slug: string;
    description: string;
    coordinates: CoordinatesDTO;
    badges: string;
    taxations: TaxationsDTO[];
    location: LocationDTO;
    pricefrom: number;
    images?: ImageDTO[];
    properties?: PropertyDTO[];
    delivery_year?: number;
    delivery_trimester?: number;
}

export interface CoordinatesDTO {
  coordinates: number[];
}

export interface TaxationsDTO {
  taxations_id: NameDTO;
}

export interface NameDTO {
  name: string;
}

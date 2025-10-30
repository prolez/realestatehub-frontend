import { ImagesDTO } from "./image.dto";

export interface PropertyDTO {
    id: number;
    title: string;
    description: string;
    type: string;
    price: number;
    typology: number;
    property_status: string;
    living_area: number;
    floor: number;
    images: ImagesDTO[];
}

import { ImageDTO } from './image.dto';

export interface PartnerDTO {
    /** Nom du partenaire */
    name: string;

    /** Image du partenaire */
    logo: ImageDTO;
}

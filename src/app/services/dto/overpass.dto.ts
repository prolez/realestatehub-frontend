import { LayerGroup } from "leaflet";

export interface OverpassDTO {
    key: string;
    name: string;
    icon: string;
    marker_color: string;
    value: number[];
    isChecked: boolean;
    layerGroup?: LayerGroup
}

export interface OverpassResponseDTO {
    nom: string;
    lat: number;
    lon: number;
    cat: string;
}

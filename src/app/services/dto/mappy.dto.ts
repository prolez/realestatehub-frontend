import { FeatureCollection } from "./geojson.dto";

export interface MappyRoutesDTO {
    deprecation_status: any;
    [prop: string]: Data
}

export interface Data {
    icon: string;
    routes: Route[];
}

export interface Route {
    time: number;
    sections: FeatureCollection[];
}
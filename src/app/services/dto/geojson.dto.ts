export interface FeatureCollection {
    type:     string;
    features: Feature[];
}
export interface Feature {
    type:       string;
    geometry:   Geometry | SimpleGeometry;
    properties: Properties;
}

export interface Geometry {
    type:        string;
    coordinates: Array<Array<number[]>>;
}

export interface SimpleGeometry {
    type:        string;
    coordinates: Array<number>;
}

export interface Properties {
    code?: string;
    nom?:  string;
    label?: string;
    name?: string;
}

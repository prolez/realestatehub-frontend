/** Représentation de la réponse d'une requête de collection à l'API de directus */
export interface DirectusCollection<T> {
    data: T;
    meta: CollectionMeta;
}

export interface CollectionMeta {
  filter_count: number;
  total_count: number;
}

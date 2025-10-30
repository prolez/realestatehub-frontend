export interface SearchParams {
  insees?: string[];
  zipcodes_in?: string;
  delivery?: string;
  price?: string;
  typology?: string;
  limit?: number;
  sort?: string;
  // not in ids (enlève les ids en paramètres des résultats)
  ninIds?: number;
  inIds?: number[];
}

export interface ArticleSearchParams {
  category?: string;
  limit?: number;
  inIds?: number[];
}

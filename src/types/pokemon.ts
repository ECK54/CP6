export type PokemonCard = {
  id: string;
  name: string;
  hp?: string;
  types?: string[];
  number?: string;
  nationalPokedexNumbers?: number[];
  images: { small: string; large: string };
};

export type PokemonSearchResponse = {
  data: PokemonCard[];
  page?: number;
  pageSize?: number;
  count?: number;
  totalCount?: number;
};

export interface PokemonImageSet {
  small: string;
  large: string;
}

export interface PokemonCard {
  id: string;
  name: string;
  hp?: string;
  types?: string[];
  number?: string;
  nationalPokedexNumbers?: number[];
  images: PokemonImageSet;
}

export interface PokemonListResponse {
  data: PokemonCard[];
  page: number;
  pageSize: number;
  count: number;
  totalCount: number;
}

export interface PokemonSingleResponse {
  data: PokemonCard;
}



export interface Product {
  id: string;
  img: {
    black: string;
    [key: string]: string;
  };
  title: string;
  price: number;
  company: string;
  country: string;
}

export interface Filtere {
  country: string;
  img: Record<string, string>;
  price: number;
}

export interface PriceRange {
  label: string;
  min: number;
  max: number;
}

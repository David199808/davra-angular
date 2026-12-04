export type ProductoApi = {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
  category: string;
  description: string;
};

export type RespuestaApi = {
  products: ProductoApi[];
};

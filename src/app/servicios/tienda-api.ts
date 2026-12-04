import { httpResource } from '@angular/common/http';
import { computed, Service } from '@angular/core';
import { map } from 'rxjs';
import { ProductoApi, RespuestaApi } from '../modelos/producto-api';
import { Categoria, Producto } from '../modelos/producto';

const CATEGORIAS: Record<string, Categoria> = {
  'mens-shirts': 'hombre',
  'mens-shoes': 'hombre',
  'mens-watches': 'hombre',
  'womens-dresses': 'mujer',
  'womens-shoes': 'mujer',
  'womens-bags': 'mujer',
  tops: 'mujer',
};

@Service()
export class TiendaApi {
  recurso = httpResource<RespuestaApi>(() => 'https://dummyjson.com/products?limit=0');

  productos = computed(() =>
    (this.recurso.value()?.products ?? [])
      .filter((p) => p.category in CATEGORIAS)
      .map((p) => this.convertir(p)),
  );

  buscar(id: number) {
    return this.productos().find((p) => p.id === id);
  }

  convertir(p: ProductoApi): Producto {
    return {
      id: p.id,
      nombre: p.title,
      precio: Math.round(p.price * 4000),
      imagen: p.thumbnail,
      tallas: ['S', 'M', 'L', 'XL'],
      categoria: CATEGORIAS[p.category],
      descripcion: p.description,
    };
  }
}

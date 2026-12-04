import { Component, computed, inject, input } from '@angular/core';
import { Carrito } from '../../servicios/carrito';
import { Pedido } from '../../modelos/pedido';
import { TarjetaProducto } from '../../tarjeta-producto/tarjeta-producto';
import { TiendaApi } from '../../servicios/tienda-api';
import { Talla } from '../../modelos/producto';
import { Router } from '@angular/router';
import { RouterLink } from '@angular/router';
import { SkeletonModule } from 'primeng/skeleton';

@Component({
  imports: [TarjetaProducto, RouterLink, SkeletonModule],
  selector: 'app-mujer',
  styleUrl: './mujer.css',
  templateUrl: './mujer.html',
})
export class Mujer {
  api = inject(TiendaApi);
  router = inject(Router);
  talla = input<string>();
  tallas = ['S', 'M', 'L', 'XL'];
  buscar = input<string>();
  carrito = inject(Carrito);

  productos = computed(() =>
    this.api.productos().filter((p) => {
      const texto = this.buscar()?.toLowerCase() ?? '';
      const esMujer = p.categoria === 'mujer';
      const tieneTalla = !this.talla() || p.tallas.includes(this.talla() as Talla);
      const coincide = !texto || p.nombre.toLowerCase().includes(texto);
      return esMujer && tieneTalla && coincide;
    }),
  );

  agregar(pedido: Omit<Pedido, 'cantidad'>) {
    this.carrito.agregar(pedido);
  }

  cambiarBusqueda(texto: string) {
    this.router.navigate([], {
      queryParams: { buscar: texto || null },
      queryParamsHandling: 'merge',
      replaceUrl: true,
    });
  }
}

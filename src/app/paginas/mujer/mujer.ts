import { Component, computed, inject, input } from '@angular/core';
import { Carrito } from '../../servicios/carrito';
import { Pedido } from '../../modelos/pedido';
import { TarjetaProducto } from '../../tarjeta-producto/tarjeta-producto';
import { TiendaApi } from '../../servicios/tienda-api';
import { Talla } from '../../modelos/producto';

@Component({
  imports: [TarjetaProducto],
  selector: 'app-mujer',
  styleUrl: './mujer.css',
  templateUrl: './mujer.html',
})
export class Mujer {
  api = inject(TiendaApi);
  talla = input<string>();
  carrito = inject(Carrito);
  productos = computed(() =>
    this.api.productos().filter((p) => {
      const esMujer = p.categoria === 'mujer';
      const tieneTalla = !this.talla() || p.tallas.includes(this.talla() as Talla);
      return esMujer && tieneTalla;
    }),
  );

  agregar(pedido: Omit<Pedido, 'cantidad'>) {
    this.carrito.agregar(pedido);
    console.log(this.carrito.items());
  }
}

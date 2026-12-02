import { Component, computed, inject, input } from '@angular/core';
import { Carrito } from '../../servicios/carrito';
import { Pedido } from '../../modelos/pedido';
import { TarjetaProducto } from '../../tarjeta-producto/tarjeta-producto';
import { TiendaApi } from '../../servicios/tienda-api';
import { Talla } from '../../modelos/producto';

@Component({
  imports: [TarjetaProducto],
  selector: 'app-hombre',
  styleUrl: './hombre.css',
  templateUrl: './hombre.html',
})
export class Hombre {
  api = inject(TiendaApi);
  talla = input<string>();
  carrito = inject(Carrito);
  productos = computed(() =>
    this.api.productos().filter((p) => {
      const esHombre = p.categoria === 'hombre';
      const tieneTalla = !this.talla() || p.tallas.includes(this.talla() as Talla);
      return esHombre && tieneTalla;
    }),
  );

  agregar(pedido: Omit<Pedido, 'cantidad'>) {
    this.carrito.agregar(pedido);
    console.log(this.carrito.items());
  }
}

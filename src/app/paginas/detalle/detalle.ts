import { Component, computed, inject, input, signal } from '@angular/core';
import { TiendaApi } from '../../servicios/tienda-api';
import { CurrencyPipe, NgOptimizedImage } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Carrito } from '../../servicios/carrito';
import { MessageService } from 'primeng/api';
import { Producto, Talla } from '../../modelos/producto';
import { SelectModule } from 'primeng/select';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';

@Component({
  imports: [CurrencyPipe, RouterLink, NgOptimizedImage, SelectModule, FormsModule, ButtonModule],
  selector: 'app-detalle',
  styleUrl: './detalle.css',
  templateUrl: './detalle.html',
})
export class Detalle {
  carrito = inject(Carrito);
  mensajes = inject(MessageService);
  tallaElegida = signal<Talla | null>(null);
  id = input.required<string>(); // llega de la URL: /producto/5 → "5"
  api = inject(TiendaApi);

  producto = computed(() => this.api.buscar(Number(this.id())));

  agregar(prenda: Producto) {
    const talla = this.tallaElegida();
    if (!talla) return;

    this.carrito.agregar({ id: prenda.id, talla });
    this.mensajes.add({
      severity: 'success',
      summary: 'Agregado',
      detail: `${prenda.nombre}, talla ${talla}`,
    });
  }

  async compartir(prenda: Producto) {
    const enlace = window.location.href;

    if (navigator.share) {
      try {
        await navigator.share({
          title: prenda.nombre,
          text: `Mira esta prenda en DAVRAWEAR: ${prenda.nombre}`,
          url: enlace,
        });
      } catch {}
    } else {
      await navigator.clipboard.writeText(enlace);
      this.mensajes.add({
        severity: 'info',
        summary: 'Enlace copiado',
        detail: 'Ya puedes pegarlo donde quieras',
      });
    }
  }
}

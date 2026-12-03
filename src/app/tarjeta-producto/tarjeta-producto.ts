import { Component, inject, input, output } from '@angular/core';
import { Producto, Talla } from '../modelos/producto';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { MessageService } from 'primeng/api';
import { NgOptimizedImage } from '@angular/common';

@Component({
  imports: [CurrencyPipe, RouterLink, ButtonModule, NgOptimizedImage],
  selector: 'app-tarjeta-producto',
  styleUrl: './tarjeta-producto.css',
  templateUrl: './tarjeta-producto.html',
})
export class TarjetaProducto {
  producto = input.required<Producto>();
  mensajes = inject(MessageService);
  pedir = output<{ id: number; talla: Talla }>();

  avisar(talla: string) {
    this.pedir.emit({ id: this.producto().id, talla: talla as Talla });
    this.mensajes.add({
      severity: 'success',
      summary: 'Agregado',
      detail: `${this.producto().nombre}, talla ${talla}`,
    });
  }
}

import { Component, inject, input, output, signal } from '@angular/core';
import { Producto, Talla } from '../modelos/producto';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { MessageService } from 'primeng/api';
import { NgOptimizedImage } from '@angular/common';
import { SelectModule } from 'primeng/select';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [CurrencyPipe, RouterLink, ButtonModule, NgOptimizedImage, SelectModule, FormsModule],
  selector: 'app-tarjeta-producto',
  styleUrl: './tarjeta-producto.css',
  templateUrl: './tarjeta-producto.html',
})
export class TarjetaProducto {
  producto = input.required<Producto>();
  mensajes = inject(MessageService);
  pedir = output<{ id: number; talla: Talla }>();
  tallaElegida = signal<Talla | null>(null);

  avisar() {
    const talla = this.tallaElegida();
    if (!talla) return;
    this.pedir.emit({ id: this.producto().id, talla: talla });
    this.mensajes.add({
      severity: 'success',
      summary: 'Agregado',
      detail: `${this.producto().nombre}, talla ${talla}`,
    });
  }
}

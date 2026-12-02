import { Component, computed, inject, input } from '@angular/core';
import { TiendaApi } from '../../servicios/tienda-api';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  imports: [CurrencyPipe, RouterLink],
  selector: 'app-detalle',
  styleUrl: './detalle.css',
  templateUrl: './detalle.html',
})
export class Detalle {
  id = input.required<string>(); // llega de la URL: /producto/5 → "5"
  api = inject(TiendaApi);

  producto = computed(() => this.api.buscar(Number(this.id())));
}

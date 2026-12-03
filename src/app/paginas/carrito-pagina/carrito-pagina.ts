import { Component, computed, inject } from '@angular/core';
import { Carrito } from '../../servicios/carrito';
import { CurrencyPipe, NgOptimizedImage } from '@angular/common';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { TiendaApi } from '../../servicios/tienda-api';
import { ConfirmationService } from 'primeng/api';
import { ButtonDirective } from 'primeng/button';
import { RouterLink } from '@angular/router';

@Component({
  imports: [CurrencyPipe, ReactiveFormsModule, NgOptimizedImage, ButtonDirective, RouterLink],
  selector: 'app-carrito-pagina',
  styleUrl: './carrito-pagina.css',
  templateUrl: './carrito-pagina.html',
})
export class CarritoPagina {
  api = inject(TiendaApi);
  carrito = inject(Carrito);
  confirmacion = inject(ConfirmationService);
  total = computed(() =>
    this.carrito.items().reduce((suma, prenda) => {
      const precio = this.buscar(prenda.id)?.precio ?? 0;
      return suma + precio * prenda.cantidad;
    }, 0),
  );

  buscar(id: number) {
    return this.api.productos().find((p) => p.id === id);
  }

  envio = new FormGroup({
    nombre: new FormControl('', [Validators.required, Validators.minLength(3)]),
    ciudad: new FormControl('', [Validators.required]),
    direccion: new FormControl('', [Validators.required]),
    celular: new FormControl('', [Validators.required, Validators.pattern(/^3\d{9}$/)]),
  });

  enviar() {
    if (this.envio.invalid) return;

    const datos = this.envio.value;

    const lineas = this.carrito.items().map((prenda) => {
      const producto = this.buscar(prenda.id);
      return `- ${producto?.nombre} talla ${prenda.talla} x ${prenda.cantidad}`;
    });

    const mensaje =
      `Hola DAVRA, quiero hacer este pedido:\n` +
      lineas.join('\n') +
      `\nTotal: $${this.total()}\n` +
      `Nombre: ${datos.nombre}\nCiudad: ${datos.ciudad}\n` +
      `Dirección: ${datos.direccion}\nCelular: ${datos.celular}`;
    window.open(`https://wa.me/57000000000?text=${encodeURIComponent(mensaje)}`);
    this.envio.reset();
    this.carrito.vaciar();
  }

  confirmarVaciar() {
    this.confirmacion.confirm({
      header: 'Vaciar carrito',
      message: '¿Seguro que quieres quitar todos los productos?',
      acceptLabel: 'Sí, vaciar',
      rejectLabel: 'Cancelar',
      accept: () => {
        this.carrito.vaciar();
      },
    });
  }
}

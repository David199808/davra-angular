import { effect, Service, signal } from '@angular/core';

@Service()
export class Sesion {
  esAdmin = signal<boolean>(this.cargar());
  guardar = effect(() => {
    localStorage.setItem('davra-admin', JSON.stringify(this.esAdmin()));
  });

  cargar(): boolean {
    const texto = localStorage.getItem('davra-admin');
    return texto ? JSON.parse(texto) : false;
  }

  entrar() {
    this.esAdmin.set(true);
  }

  salir() {
    this.esAdmin.set(false);
  }
}

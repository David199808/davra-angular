import { Component } from '@angular/core';
import { Encabezado } from './encabezado/encabezado';
import { RouterOutlet } from '@angular/router';
import { ToastModule } from 'primeng/toast';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { Pie } from './pie/pie';

@Component({
  imports: [Encabezado, RouterOutlet, ToastModule, ConfirmDialogModule, Pie],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {}

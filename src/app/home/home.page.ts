import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})

export class HomePage {

  // Modelo de datos vinculado a ngModel
  registro = {
    nombre: '',
    email: '',
    carrera: '',
    notificaciones: false
  };

  // Variable para controlar la visibilidad del resumen
  enviado = false;

  constructor() {}

  onSubmit() {
    if (this.registro.nombre && this.registro.email) {
      this.enviado = true;
      console.log('Datos capturados:', this.registro);
    } else {
      alert('Por favor, completa los campos obligatorios.');
    }
  }
}
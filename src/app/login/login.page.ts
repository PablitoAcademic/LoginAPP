import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController } from '@ionic/angular'; // Importamos AlertController

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: false,
})
export class LoginPage {
  // Modelo de usuario
  user = { email: '', password: '' };
  isRegister: boolean = false; // Controla si mostramos Login o Registro

  constructor(
    private router: Router,
    private alertController: AlertController
  ) {}

  // Función para mostrar alertas
  async mostrarAlerta(header: string, message: string) {
    const alert = await this.alertController.create({
      header: header,
      message: message,
      buttons: ['OK'],
      cssClass: 'custom-alert'
    });
    await alert.present();
  }

  // Acción al presionar Login o Registro
  async onAction() {
    // Validar campos vacíos
    if (!this.user.email || !this.user.password) {
      await this.mostrarAlerta('Campos obligatorios', 'Por favor, introduce tu correo y contraseña.');
      return; // No continuar si hay campos vacíos
    }

    if (this.isRegister) {
      // Lógica de Registro simulada
      await this.mostrarAlerta('Cuenta Creada', 'Te has registrado con éxito. Ahora puedes iniciar sesión.');
      this.isRegister = false; // Volver al modo login
      this.user = { email: '', password: '' }; // Limpiar campos
    } else {
      // Lógica de Login simulada
      if (this.user.email === 'pablo@utags.edu.mx' && this.user.password === '12345') {
        await this.mostrarAlerta('Acceso Correcto', 'Bienvenido al sistema académico.');
        this.router.navigate(['/home']);
      } else {
        await this.mostrarAlerta('Error de Login', 'Correo o contraseña incorrectos.');
      }
    }
  }

  toggleMode() {
    this.isRegister = !this.isRegister;
    this.user = { email: '', password: '' }; // Limpiar campos al cambiar de modo
  }
}

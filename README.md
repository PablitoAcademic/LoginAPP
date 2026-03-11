Proyecto Ionic Angular - Login

Este proyecto es un ejemplo de aplicación Ionic con Angular que implementa un sistema básico de login y registro de usuarios. Ideal para aprender a crear aplicaciones híbridas móviles y web con autenticación.

🔹 Tecnologías utilizadas

Ionic Framework – Desarrollo híbrido para móvil y web

Angular – Framework frontend

TypeScript – Lenguaje principal

Node.js & npm – Entorno y gestión de dependencias

Capacitor – Acceso a funcionalidades nativas del dispositivo (opcional)

🔹 Características

Login y registro de usuarios con validación de campos

Navegación entre páginas usando Angular Routing

Interfaz adaptativa y responsive

Estructura modular para fácil escalabilidad

🔹 Demo

⚠️ Actualmente este proyecto utiliza datos locales. Para producción, se recomienda integrar una API real o base de datos.


Ejemplo de pantalla de login

🔹 Instalación

Clona el repositorio y entra en la carpeta del proyecto:

git clone https://github.com/tu-usuario/mi-proyecto-ionic.git
cd mi-proyecto-ionic

Instala las dependencias:

npm install

Corre la aplicación en modo desarrollo:

ionic serve
🔹 Uso

Abre la aplicación en el navegador o dispositivo móvil.

Ingresa un email y contraseña en la pantalla de login.

Si no tienes cuenta, regístrate.

Una vez logueado, serás dirigido a la página principal.

Para producción, se recomienda reemplazar la autenticación local por una API real.

🔹 Estructura del proyecto
src/
 ├── app/
 │    ├── login/          # Componentes y páginas de login
 │    ├── register/       # Componentes y páginas de registro
 │    └── services/       # Servicios, por ejemplo AuthService
 ├── assets/              # Imágenes y recursos estáticos
 └── environments/        # Configuración de entornos (dev, prod)
 
🔹 Contribución

Haz un fork del repositorio

Crea una nueva rama para tu feature (git checkout -b feature/nueva-funcionalidad)

Haz commit de tus cambios (git commit -m "Agrega nueva funcionalidad")

Empuja tu rama (git push origin feature/nueva-funcionalidad)

Abre un Pull Request

🔹 Licencia

MIT License © [Jose Pablo Robles Huerta]

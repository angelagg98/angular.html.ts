import { Component, signal } from '@angular/core';
import { User } from './models/user.model'; // ← agrega esta línea


@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
})
export class AppComponent {
 users: User[] = [
    {id:1, name: 'Ana Torres', email: 'ana@gmail.com', role: 'admin', isActive: true, phone: '3001425684'},
     {id:2, name: 'camilo giraldo', email: 'camilog@gmail.com', role: 'player', isActive: false},
     {id:3, name: 'maria lopez', email: 'mlopez@gmail.com', role: 'manager', isActive: true},
          
  ];

  toggleActive(userId: number): void{
    const user = this.users.find(u => u.id === userId);
    if(!user) return;
    user.isActive = !user.isActive;
  }

  getActiveUsersCount(): number{
    return this.users.filter(u => u.isActive).length;
  }


  // variables para el formulario

  newName: string = '';
  newEmail: string = '';
  newRole: 'admin' | 'player' | 'manager' = 'player';
  formError: string = '';

  //función para agregar un nuevo usuario

  addUser(): void{  //función para agregar un nuevo usuario se ejecuta cuando el usuaerio hace click en el boton agregar 
    this.formError = '';  // Limpia cualquier mensaje de error anterior antes de validar

    if(!this.newName.trim()){   // trim() elimina espacios en blanco al inicio y al final de la cadena, si el resultado es una cadena vacía, significa que el nombre no es válido
    this.formError = 'el nombre es obligatorio';
    return;
    }

    if ( !this.newEmail.trim()){
      this.formError = 'el email es obligatorio';
      return;
    }

    if (!this.newEmail.includes('@')){
      this.formError = 'el email debe contener @';
      return;
    }


    const newUser: User = {
      id: this.getNextUserId(),
      name: this.newName.trim(),
      email: this.newEmail.trim(),
      role: this.newRole,
      isActive: true
    };

      this.users.push(newUser);   // limpia el formulario después de agregar el usuario a la lista
      this.newName = '';
      this.newEmail = '';
      this.newRole = 'player';
    }

      getNextUserId(): number {
      if (this.users.length === 0) return 1;
      const maxId = Math.max(...this.users.map(u => u.id)); // extrae solo los ids de todos los usuarios ... separa el array en valores individuales 
      return maxId + 1;
 }



}
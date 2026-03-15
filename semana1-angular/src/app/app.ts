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

  addUser(): void{
    this.formError = '';

    if(!this.newName.trim()){
    this.formError = 'el nombre es obligatorio';
    return;
    }

    if
  }
}
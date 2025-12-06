import { Component } from '@angular/core';
import { StorageService } from '../../services/storage.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {
  username: string = '';

  constructor(private storageService: StorageService) {
    this.username = this.storageService.getUsername() || 'Usuario';
  }

  get welcomeMessage(): string {
    return this.username ? `Hola, ${this.username}!` : 'Bienvenido/a';
  }
}
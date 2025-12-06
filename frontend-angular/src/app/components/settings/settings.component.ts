import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../services/api.service';
import { StorageService } from '../../services/storage.service';

@Component({
  selector: 'app-settings',
  templateUrl: './settings.component.html',
  styleUrls: ['./settings.component.css']
})
export class SettingsComponent implements OnInit {
  username: string = '';
  ngrokUrl: string = '';
  currentApiUrl: string = '';

  constructor(
    private storageService: StorageService,
    private apiService: ApiService
  ) {}

  ngOnInit(): void {
    this.loadSettings();
  }

  loadSettings(): void {
    this.username = this.storageService.getUsername();
    this.ngrokUrl = localStorage.getItem('ngrokUrl') || 'http://localhost:3000';
    this.currentApiUrl = this.apiService.getCurrentApiUrl();
  }

  saveUsername(): void {
    this.storageService.setUsername(this.username);
    alert('Nombre de usuario guardado correctamente');
  }

  saveNgrokUrl(): void {
    if (this.ngrokUrl && !this.ngrokUrl.startsWith('http')) {
      alert('La URL debe comenzar con http:// o https://');
      return;
    }
    
    this.apiService.updateApiUrl(this.ngrokUrl);
    this.currentApiUrl = this.apiService.getCurrentApiUrl();
    alert(`URL de API actualizada a: ${this.ngrokUrl}`);
  }

  resetSettings(): void {
    if (confirm('¿Restaurar configuración por defecto?')) {
      localStorage.clear();
      this.loadSettings();
      alert('Configuración restaurada');
    }
  }
}
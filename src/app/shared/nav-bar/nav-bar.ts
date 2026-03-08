import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Auth } from '../../services/auth';

@Component({
  selector: 'app-nav-bar',
  imports: [CommonModule, RouterModule],
  templateUrl: './nav-bar.html',
  styleUrl: './nav-bar.css',
})
export class NavBar {
  user: { name?: string, role?: string, email?: string } | null = null;

  menuItems = [
    { label: 'Lista Formulario', route: '/comercioList' },
    { label: 'Crear Formulario', route: '/comercioForm' },
  ];

  constructor(
    private authSer: Auth
  ) {
    this.user = this.authSer.getUserInfo() || null;
  }


}

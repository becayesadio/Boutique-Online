import { Component, signal } from '@angular/core';
import { Router, RouterOutlet, NavigationEnd } from "@angular/router";
import { Header } from './header/header';
import { Footer } from './footer/footer';
import { CommonModule } from '@angular/common';
import { Home } from './home/home';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Footer, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('boutique-online');
  
  // ✅ Variable pour détecter les pages sans layout
  showLayout = true;

  constructor(private router: Router) {
    // ✅ Écouter les changements de route
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event: any) => {
      // ✅ Masquer header/footer sur login, register, etc.
      const hideLayoutRoutes = ['/login', '/register', '/mot-de-passe-oublie'];
      this.showLayout = !hideLayoutRoutes.includes(event.url);
    });
  }
}
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrls: ['./login.scss']
})
export class Login {
  // Variables pour le formulaire
  email: string = '';
  password: string = '';
  rememberMe: boolean = false;
  showPassword: boolean = false;
  
  // Variables pour les messages
  errorMessage: string = '';
  isLoading: boolean = false;

  constructor(private router: Router) {}

  // Afficher/masquer le mot de passe
  togglePasswordVisibility() {
    this.showPassword = !this.showPassword;
  }

  // Fonction de connexion
  onLogin() {
    // Réinitialiser le message d'erreur
    this.errorMessage = '';

    // Validation simple
    if (!this.email || !this.password) {
      this.errorMessage = 'Veuillez remplir tous les champs';
      return;
    }

    // Validation de l'email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(this.email)) {
      this.errorMessage = 'Adresse email invalide';
      return;
    }

    // Simuler une connexion
    this.isLoading = true;

    // Simulation d'une requête API (remplacer par votre vraie API plus tard)
    setTimeout(() => {
      this.isLoading = false;
      
      // Pour l'instant, on accepte n'importe quel email/mot de passe
      console.log('Connexion réussie!');
      console.log('Email:', this.email);
      console.log('Remember me:', this.rememberMe);
      
      // Redirection vers la page d'accueil
      this.router.navigate(['/home']);
    }, 1500);
  }

  // Connexion avec Google (à implémenter plus tard)
  loginWithGoogle() {
    console.log('Connexion avec Google');
    // TODO: Implémenter l'authentification Google
  }

  // Connexion avec Facebook (à implémenter plus tard)
  loginWithFacebook() {
    console.log('Connexion avec Facebook');
    // TODO: Implémenter l'authentification Facebook
  }
}
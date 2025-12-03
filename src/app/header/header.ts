import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './header.html',
  styleUrls: ['./header.scss']
})
export class Header {
  // Compteur du panier (pour l'instant statique)
  cartCount = 0;

  // Fonction de recherche
  onSearch(searchTerm: string) {
    console.log('Recherche:', searchTerm);
    // TODO: Implémenter la recherche plus tard
  }

}
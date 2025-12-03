import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
interface Produit {
  id: number;
  nom: string;
  description: string;
  prix: number;
  image: string;
  categorie: string;
}

interface Temoignage {
  id: number;
  nom: string;
  ville: string;
  message: string;
  photo: string;
  stars: number;
}

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrls: ['./home.scss'],
  standalone: true,
  imports: [CommonModule]
})
export class Home implements OnInit {
  
  // Données produits
  produitsPopulaires: Produit[] = [
    { id: 1, nom: 'Miel Pur du Sine Saloum', description: 'Un goût authentique et naturel', prix: 8500, image: 'assets/miel-naturel.png', categorie: 'alimentation' },
    { id: 2, nom: 'Jus de Bissap', description: 'Naturellement rafraîchissant', prix: 5000, image: 'assets/bissap.jpg', categorie: 'alimentation' },
    { id: 3, nom: 'Mangues Séchées', description: 'Douceur tropicale du Sénégal', prix: 4500, image: 'assets/mangue.jpg', categorie: 'alimentation' }
  ];

  produitsLocaux: Produit[] = [
    { id: 1, nom: 'Miel Pur du Sine Saloum', description: 'Produit artisanal et naturel.', prix: 8500, image: 'assets/miel-naturel.png', categorie: 'alimentation' },
    { id: 2, nom: 'Jus de Bissap', description: 'Rafraîchissant et naturel.', prix: 5000, image: 'assets/bissap.jpg', categorie: 'alimentation' },
    { id: 3, nom: 'Beurre d\'Arachide', description: 'Goûtez l\'authenticité du Sénégal.', prix: 6500, image: 'assets/beurre-arachide-.png', categorie: 'alimentation' },
    { id: 4, nom: 'Mangue Séchée', description: 'Douce et pleine de soleil.', prix: 4500, image: 'assets/mangue-s-ch-.png', categorie: 'alimentation' },
    { id: 5, nom: 'Poudre de Bouye', description: 'Naturelle et vitaminée.', prix: 7000, image: 'assets/poudre-bouye-naturel-.png', categorie: 'alimentation' }
  ];

  produitsTextile: Produit[] = [
    { id: 1, nom: 'Wax', description: 'Élégante et colorée.', prix: 8500, image: 'assets/tissu-wax.png', categorie: 'textile' },
    { id: 2, nom: 'Robe Traditionnelle', description: 'Classique et moderne.', prix: 8500, image: 'assets/robes.png', categorie: 'textile' },
    { id: 3, nom: 'Boubou Homme', description: 'Confortable et stylé.', prix: 58500, image: 'assets/boubou-homme.png', categorie: 'textile' },
    { id: 4, nom: 'Sac en Wax', description: 'Unique et tendance.', prix: 78500, image: 'assets/sacs-artisanaux.png', categorie: 'textile' }
  ];

  produitsArtisanat: Produit[] = [
    { id: 1, nom: 'Statue en Bois', description: 'Sculptée à la main par des artisans locaux.', prix: 9000, image: 'assets/statue-en-bois.jpg', categorie: 'artisanat' },
    { id: 2, nom: 'Panier en Osier', description: 'Tressé avec soin à partir de fibres naturelles.', prix: 5500, image: 'assets/panier.jpg', categorie: 'artisanat' },
    { id: 3, nom: 'Tableau Artisanal', description: 'Œuvre d\'art inspirée de la culture sénégalaise.', prix: 13500, image: 'assets/tableux.jpg', categorie: 'artisanat' },
    { id: 4, nom: 'Bijoux en Perles', description: 'Faits à la main, élégants et colorés.', prix: 7000, image: 'assets/des-diamants-luxueux-de-l-art-numerique.jpg', categorie: 'artisanat' }
  ];

  produitsMer: Produit[] = [
    { id: 1, nom: 'Poisson Frais', description: 'Directement de la mer.', prix: 15000, image: 'assets/poisson-cru-sur-le-marche.jpg', categorie: 'mer' },
    { id: 2, nom: 'Crevettes', description: 'Délicieuses et fraîches.', prix: 20000, image: 'assets/crevettes-sur-comptoir-du-marche.jpg', categorie: 'mer' },
    { id: 3, nom: 'Huîtres', description: 'Frais et savoureux.', prix: 12000, image: 'assets/hu-tres (1).png', categorie: 'mer' }
  ];

  produitsCosmetics: Produit[] = [
    { id: 1, nom: 'Crème Visage', description: 'Produit naturel pour le visage', prix: 15000, image: 'assets/cr-me-visage.png', categorie: 'cosmetique' },
    { id: 2, nom: 'Huile d\'Argan', description: 'Huile pure d\'argan', prix: 12000, image: 'assets/huile-d-argan.png', categorie: 'cosmetique' },
    { id: 3, nom: 'Masque Cheveux', description: 'Masque nourrissant', prix: 10000, image: 'assets/masque-cheveux.png', categorie: 'cosmetique' }
  ];

  // Données témoignages
  temoignages: Temoignage[] = [
    { id: 1, nom: 'Awa Ndiaye', ville: 'Dakar, Sénégal', message: 'Des produits locaux d\'une qualité exceptionnelle ! Le miel est délicieux 🍯.', photo: 'assets/t-moignage-une-photo-cliente-satisfaite-s-n-galais.png', stars: 5 },
    { id: 2, nom: 'Mamadou Diop', ville: 'Saint-Louis', message: 'J\'adore la plateforme Made in Senegal. On y retrouve tout le savoir-faire local 🇸🇳.', photo: 'assets/t-moignage-une-photo-cliente-satisfaite-s-n-galais (1).png', stars: 4 },
    { id: 3, nom: 'Fatou Sarr', ville: 'Thiès', message: 'Service rapide, produits naturels, je recommande vivement 🌿.', photo: 'assets/t-moignage-un-photo-client-satisfait-s-n-galaise-a.png', stars: 5 }
  ];

  // Carrousel
  carouselSlides = [
    { image: 'assets/background-mer-pour-les-pecheur-en-afrique.png', titre: 'Bienvenue sur notre boutique en ligne.', description: 'Découvrez nos produits locaux et éthiques.' },
    { image: 'assets/bg3.png', titre: 'Bienvenue sur notre boutique en ligne.', description: 'Découvrez nos produits locaux et éthiques.' },
    { image: 'assets/bg2.png', titre: 'Bienvenue sur notre boutique en ligne.', description: 'Découvrez nos produits locaux et éthiques.' }
  ];

  currentSlide = 0;

  constructor() { }

  ngOnInit(): void {
    // Démarrer le carrousel automatique
    this.startCarousel();
  }

  // CARROUSEL
  startCarousel(): void {
    setInterval(() => {
      this.currentSlide = (this.currentSlide + 1) % this.carouselSlides.length;
    }, 5000);
  }

  nextSlide(): void {
    this.currentSlide = (this.currentSlide + 1) % this.carouselSlides.length;
  }

  prevSlide(): void {
    this.currentSlide = (this.currentSlide - 1 + this.carouselSlides.length) % this.carouselSlides.length;
  }

  goToSlide(index: number): void {
    this.currentSlide = index;
  }

  // PANIER ET FAVORIS
  ajouterAuPanier(produit: Produit): void {
    console.log('Produit ajouté au panier:', produit);
    // Ajouter la logique pour ajouter au panier
  }

  ajouterAuxFavoris(produit: Produit): void {
    console.log('Produit ajouté aux favoris:', produit);
    // Ajouter la logique pour ajouter aux favoris
  }

  // SCROLL HORIZONTAL
  scrollProduits(direction: 'left' | 'right', elementId: string): void {
    const element = document.getElementById(elementId);
    if (element) {
      const scrollAmount = 300;
      if (direction === 'left') {
        element.scrollLeft -= scrollAmount;
      } else {
        element.scrollLeft += scrollAmount;
      }
    }
  }

  // FILTRER PRODUITS PAR CATÉGORIE
  filtrerProduits(categorie: string, liste: Produit[]): Produit[] {
    return liste.filter(p => p.categorie === categorie);
  }

  // AFFICHER LES ÉTOILES
  obtenirEtoiles(nombre: number): number[] {
    return Array(nombre).fill(0);
  }
}
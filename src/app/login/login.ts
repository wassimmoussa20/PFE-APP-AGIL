import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms'; // Importer FormsModule
import { AuthService } from '../auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true, // Si c'est un composant autonome
  imports: [FormsModule], // Ajouter FormsModule ici
  templateUrl: './login.html',
  styleUrl: './login.css'
})

export class LoginComponent {
  constructor(private authService: AuthService, private router: Router) {}

  onSubmit() {
    // Simuler une connexion pour l'instant
    const email = 'test@example.com'; // Remplace par la valeur du formulaire
    const password = 'password'; // Remplace par la valeur du formulaire
    this.authService.login(email, password).subscribe((success: any) => {
      if (success) {
        this.router.navigate(['/dashboard']);
      } else {
        alert('Échec de la connexion');
      }
    });
  }
}
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../Services/auth.service';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [RouterLink,RouterLinkActive,ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
 loginForm: FormGroup;
  errorMessage: string = '';
  isLoading: boolean = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
   this.loginForm = this.fb.group({
  username: ['', [Validators.required, Validators.email]],
  password: ['', [Validators.required]]
});

  }

 onSubmit() {
  if (this.loginForm.invalid || this.isLoading) return;

  this.isLoading = true;
  this.errorMessage = '';
const { username, password } = this.loginForm.value;
console.log('Login:', username, 'Password:', password);


  this.authService.login(username,password).subscribe({
    next: (response: any) => {
      this.isLoading = false;
      this.authService.setCurrentUser(response);
      this.redirectBasedOnRole(response.role);
    },
    error: (error) => {
      this.isLoading = false;
      this.errorMessage = error.message;
      console.error('Erreur de connexion:', error); // Log l'erreur
    }
  });
}



  private redirectBasedOnRole(role: string) {
    switch(role?.toUpperCase()) {
      case 'ETUDIANT':
        this.router.navigate(['/etudiant-dashboard']);
        break;
      case 'ADMIN':
        this.router.navigate(['/admin-dashboard']);
        break;
      case 'ENTREPRISE':
        this.router.navigate(['/entreprise-dashboard']);
        break;
      default:
        this.errorMessage = 'Unknown user role';
        this.authService.logout();
    }
  }
}

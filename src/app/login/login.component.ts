import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {

  form: FormGroup;
  erro: string = '';

  constructor(private fb: FormBuilder,
     public authService: AuthService,
     private router: Router ) {
      this.form = this.fb.group({
        email: ['', [Validators.required, Validators.email]],
        senha: ['', Validators.required]
      });
     }

     login() {
       const { email, senha} = this.form.value;
       this.authService.login(email, senha).subscribe({
        next: () => this.router.navigate(['/home']),
        error: (err) => this.erro = 'E-mail ou senha inválidos'
       });
     }


  ngOnInit(): void {
  }

}

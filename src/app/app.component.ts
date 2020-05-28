import { Component } from '@angular/core';
import { AuthService } from '../app/services/auth.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})

export class AppComponent {
  title = 'Connect-firebase-with-angular';
  loginForm: FormGroup;
  errorMessage = '';

  constructor(
    public authService: AuthService,
    private fb: FormBuilder,
    private router: Router) {
    this.createForm();
  }

  createForm() {
    this.loginForm = this.fb.group({
      email: ['pepe.admin@myemail.com', Validators.required ],
      password: ['', Validators.required]
    });
  }

  tryGoogleLogin() {
    this.authService.doGoogleLogin()
    .then(res => {
      this.router.navigate(['/user']);
    });
  }

  tryLogin(value: { email: string; password: string; }) {
    // window.alert(value.email + 'xx');
    this.authService.doLogin(value)
    .then(res => {
      this.router.navigate(['/user']);
    }, err => {
      console.log(err);
      this.errorMessage = err.message;
    });
  }
}

import { Component, OnInit } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})

export class LoginComponent implements OnInit {

  title = 'Connect-firebase-with-angular';
  loginForm: FormGroup;
  errorMessage = '';

  ngOnInit() {
  }

  constructor(
    public authService: AuthService,
    private fb: FormBuilder,
    private router: Router) {
    this.createForm();
  }

  createForm() {
    this.loginForm = this.fb.group({
      email: ['rob.voto.au@gmail.com', Validators.required ],
      password: ['', Validators.required]
    });
  }

  /** ToDo: merge with tryGoogleLogin*/
  async tryFacebookLogin() {
    await this.authService.doFacebookLogin()
    .then(res => {
      this.router.navigate(['/user']);
    }, err => {
      console.log(err);
      this.errorMessage = err.message;
    });
  }

  async tryGoogleLogin() {
    await this.authService.doGoogleLogin()
    .then(res => {
      this.router.navigate(['/user']);
    }, err => {
      console.log(err);
      this.errorMessage = err.message;
    });
  }

    async tryLogin(value: { email: string; password: string; }) {
    await this.authService.doLogin(value)
    .then(res => {
      if (!this.authService.isEmailVerified){
        this.errorMessage = 'Your email is not verified yet';
      } else {
        this.router.navigate(['/user']);
      }
    }, err => {
      console.log(err);
      this.errorMessage = err.message;
    });
  }

}

import { Component, OnInit } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent implements OnInit {

  registerForm: FormGroup;
  errorMessage = '';

  constructor(
    public authService: AuthService,
    private router: Router,
    private fb: FormBuilder) {
      this.createForm();
    }

  createForm() {
    this.registerForm = this.fb.group({
      email: ['rob.voto.au@gmail.com', Validators.required ],
      password: ['', Validators.required]
    });
  }

  tryRegister(value: { email: string; password: string; }) {
    this.authService.doRegister(value)
    .then(res => {
      console.log(res);
      // this.errorMessage = 'Your account has been created';
    }, err => {
      console.log(err);
      this.errorMessage = err.message;
    });
  }

  tryFacebookRegistration() {
    this.authService.doFacebookLogin()
    .then(res => {
      console.log(res);
      this.router.navigate(['/user']);
    }, err => {
      console.log(err);
      this.errorMessage = err.message;
    });
  }

  async tryGoogleRegistration() {
    return await this.authService.doGoogleLogin()
    .then(res => {
      console.log(res);
      alert('tryGoogleRegistration ok');
      //  this.ngZone.run(() => {
      //     this.router.navigate(['dashboard']);
      //   })
      this.router.navigate(['/user']);
    }, err => {
      console.log(err);
      alert('tryGoogleRegistration no ok');
      this.errorMessage = err.message;
    });
  }

  // tryGithubRegistration() {
  //   this.authService.doGitHubAuth();
  // }

  ngOnInit() {
  }

}

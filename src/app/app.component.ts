import { Component } from '@angular/core';
import { AuthService } from '../app/services/auth.service'
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'Connect-firebase-with-angular';
  loginForm: FormGroup;

  constructor(
    public authService: AuthService,
  ) {
    this.createForm();
  }

  createForm() {
    this.loginForm = this.fb.group({
      email: ['', Validators.required ],
      password: ['',Validators.required]
    });
  }

  doGoogleLogin(){
    this.authService.doGoogleLogin();
  }
}

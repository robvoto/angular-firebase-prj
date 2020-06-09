import { Component, OnInit } from '@angular/core';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-user',
  templateUrl: './user.component.html',
  styleUrls: ['./user.component.css']
})

export class UserComponent implements OnInit {
  user: firebase.User;

  constructor(
    public authService: AuthService,
    ) { }

  ngOnInit(): void {
    // this.user = JSON.parse(localStorage.getItem('user'));
    this.user = this.authService.currentUser;
  }

  logout() {
    this.authService.doLogout()
  }
}

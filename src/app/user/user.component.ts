import { Component, OnInit } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { Location } from '@angular/common';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-user',
  templateUrl: './user.component.html',
  styleUrls: ['./user.component.css']
})

export class UserComponent implements OnInit {

  constructor(
    public authService: AuthService,
    private location: Location,
    private route: ActivatedRoute) { }

  ngOnInit(): void {
    this.route.data.subscribe(routeData => {
      let data = routeData['data'];
      if (data) {
        alert(data);
        // var user = firebase.auth().currentUser;
        // this.user = data;
        // this.createForm(this.user.name);
      }
    })
  }

  logout() {
    this.authService.doLogout()
    .then((res: any) => {
      this.location.back();
    }, (error: any) => {
      console.log('Logout error', error);
    });
  }
}

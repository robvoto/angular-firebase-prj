import { Injectable } from '@angular/core';
// import { User } from "../services/user";
// import { AngularFirestore, AngularFirestoreDocument } from '@angular/fire/firestore';
import { Router } from '@angular/router';
import { AngularFireAuth } from '@angular/fire/auth';
import * as firebase from 'firebase/app';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  // user: firebase.User; // Save logged in user data

  constructor(
    // public afs: AngularFirestore,   // Inject Firestore service
    public afAuth: AngularFireAuth,// Inject Firebase auth service
    private router: Router
    // public ngZone: NgZone // NgZone service to remove outside scope warning
  ) {
    /* Saving user data in localstorage when
    logged in and setting up null when logged out */
    this.afAuth.authState.subscribe(user => {
      if (user) {
        // this.user = user; alert('AuthService constr' + user.email);
        localStorage.setItem('user', JSON.stringify(user));
      } else {
        localStorage.setItem('user', null);
      }
    })
  }

  doGoogleLogin() {
    return new Promise<any>((resolve, reject) => {
      const provider = new firebase.auth.GoogleAuthProvider();

      provider.addScope('profile');
      provider.addScope('email');
      this.afAuth.auth
      .signInWithPopup(provider)
      .then(res => {
        resolve(res);
      }, err => {
        console.log(err);
        reject(err);
      });
    });
  }

  doRegister(value: { email: string; password: string; }) {
    return new Promise((resolve, reject) => {
      firebase.auth().createUserWithEmailAndPassword(value.email, value.password)
      .then(result => {
        this.sendVerificationMail();
        console.log('Success!', value);
        resolve(result);
      }, err => {
         console.log('Something went wrong:', err.message);
         reject(err);
      })
    });
  }

  async doLogin(value: { email: string; password: string; }) {
    return new Promise<any>((resolve, reject) => {
      firebase.auth().signInWithEmailAndPassword(value.email, value.password)
      .then(result => {
        resolve(result);
      }, err => reject(err));
    });
  }

  async doLogout() {
    await this.afAuth.auth.signOut()
      .then((res: any) => {
        // this.location.back();
        localStorage.removeItem('user');
        this.router.navigate(['login']);
      }, (error: any) => {
        console.log('Logout error', error);
      });
  }

    // Send email verfificaiton when new user sign up
  private async sendVerificationMail() {
    return this.afAuth.auth.currentUser.sendEmailVerification()
    .then(() => {
      this.router.navigate(['verify-email-address']);
    })
  }

  get isLoggedIn(): boolean {
    const  user  =  JSON.parse(localStorage.getItem('user'));
    return (user !== null && user.emailVerified !== false) ? true : false;
  }
}

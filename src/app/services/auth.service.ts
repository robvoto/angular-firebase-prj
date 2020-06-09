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
  // userData: firebase.User; // Save logged in user data

  constructor(    
    public afAuth: AngularFireAuth, // Inject Firebase auth service
    private router: Router
    // public ngZone: NgZone // NgZone service to remove outside scope warning
  ) {
    /* *********  THIS IS IN EVERY EXAMPLE ON THE NET but it didn't work for me.
     The storate always got updated too late. So instead I use  afAuth.auth.currentUser; ************ /

    /* Saving user data in localstorage when logged in and setting up null when logged out */
    // this.afAuth.authState.subscribe(user => {
    //   if (user) {
    //     alert('subscribe' + user);
    //     this.userData = user;
    //     localStorage.setItem('user', JSON.stringify(this.userData));
    //   } else {
    //     localStorage.setItem('user', null);
    //   }
    // })
  }

  public get currentUser(): firebase.User {
    return this.afAuth.auth.currentUser;
  }

  /******************************************** REGISTRATION ********************************************************/
  // Auth logic to run auth providers
  private authLogin(provider: firebase.auth.AuthProvider) {
    return new Promise((resolve, reject) => {
      this.afAuth.auth.signInWithPopup(provider)
      .then(res => {
        // alert('authLogin Success!');
        // this.userData = this.afAuth.auth.currentUser;
        console.log('AuthLogin success!', res.user.email);
        resolve(res);
      },
      err => {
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
        console.log('Registration Success!', value.email);
        resolve(result);
      }, err => {
         console.log('Registration: Something went wrong:', err.message);
         reject(err);
      })
    });
  }

  /******************************************** LOGIN ********************************************************/
  async doLogin(value: { email: string; password: string; }) {
    return await new Promise<any>((resolve, reject) => {
      firebase.auth().signInWithEmailAndPassword(value.email, value.password)
      .then(result => {
        console.log('Login Success!', value.email);
        // this.userData = this.afAuth.auth.currentUser;
        // alert('y' + this.userData);
        // localStorage.setItem('user', JSON.stringify(this.userData));
        resolve(result);
      }, err => {
        reject(err);
      });
    });
  }

  doGitHubLogin() {
    const githubProvider = new firebase.auth.GithubAuthProvider();
    githubProvider.addScope('repo');
    return this.authLogin(githubProvider);
  }

  async doFacebookLogin() {
    const fbProvider = new firebase.auth.FacebookAuthProvider();
    return await this.authLogin(fbProvider);
  }

  async doGoogleLogin() {
    const googleProvider = new firebase.auth.GoogleAuthProvider();
    //: Specify additional OAuth 2.0 scopes that you want to request from the authentication provider. To add a scope, call addScope. 
    googleProvider.addScope('profile');
    googleProvider.addScope('email');

    return await this.authLogin(googleProvider);
  }

  async doLogout() {
    await this.afAuth.auth.signOut()
      .then((res: any) => {   // this.location.back(); localStorage.removeItem('user');
        console.log('Logging user out...');
        this.router.navigate(['login']);
      }, (error: any) => {
        console.log('Logout error', error);
      });
  }

  /******************************************** MISC ********************************************************/
  get isEmailVerified(): boolean {
    const user = this.afAuth.auth.currentUser;

    if (user !== null) {
      return user.emailVerified;
    }

    return false;
  }

  // Send email verification when new user sign up
  async sendVerificationMail() {
    return this.afAuth.auth.currentUser.sendEmailVerification()
    .then(() => {
      this.router.navigate(['verify-email-address']);
    })
  }

  get isLoggedIn(): boolean {
    // const user = JSON.parse(localStorage.getItem('user'));
    const user = this.afAuth.auth.currentUser;
    return (user !== null && user.emailVerified !== false) ? true : false;
  }

    // Reset Forggot password
  async forgotPassword(passwordResetEmail: string) {
    return this.afAuth.auth.sendPasswordResetEmail(passwordResetEmail)
    .then(() => {
      window.alert('Password reset email sent, check your inbox.');
    }).catch((error) => {
      window.alert(error)
    })
  }
 
}

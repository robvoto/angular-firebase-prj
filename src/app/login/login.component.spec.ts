import { async, ComponentFixture, TestBed, inject} from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { LoginComponent } from './login.component';
import { RouterTestingModule } from '@angular/router/testing';
import {AngularFireAuth} from '@angular/fire/auth';
import {AngularFireModule} from '@angular/fire';
import {AuthService} from '../services/auth.service';
import {environment} from '../../environments/environment';


// import 'rxjs/add/observable/of';
// import { Observable } from 'rxjs/Rx';

  const goodUser = { //Hernan's USER
    isAnonymous: false,
    email: 'thewriter30@gmail.com',
    uid: 'pr5r7Ax8EMf8dhZAstgC8JTyXx53'
  } as firebase.User;
  

describe('LoginComponent', () => {
  let component: LoginComponent;
  let fixture: ComponentFixture<LoginComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ LoginComponent ],
      imports: [ 
        RouterTestingModule,
        ReactiveFormsModule,
        AngularFireModule.initializeApp(environment.firebaseConfig)
    ],
    providers: [ 
      AngularFireAuth,
      AuthService
    ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(LoginComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();  
  });

  it('should create component', () => {
    expect(component).toBeTruthy();
  });

  it(`should have as title 'Connect-firebase-with-angular'`, () => {
    const fixture = TestBed.createComponent(LoginComponent);
    const app = fixture.debugElement.componentInstance;
    expect(app.title).toEqual('Connect-firebase-with-angular');
  });
 
  it('Should start a Google login sign in window', async( inject([ AuthService ], (authService: AuthService) => {
    const fixture = TestBed.createComponent(LoginComponent);
    const app = fixture.debugElement.componentInstance;
    expect(app.tryGoogleLogin()).toBeTruthy();
  })));    
    
});

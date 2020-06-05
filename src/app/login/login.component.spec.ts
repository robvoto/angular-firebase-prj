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

describe('LoginComponent', () => {
  let component: LoginComponent;
  let fixture: ComponentFixture<LoginComponent>;

  // const authState = {
  //   isAnonymous: true,
  //   uid: '17WvU2Vj58SnTz8v7EqyYYb0WRc2'
  // } as firebase.User;
  
  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ LoginComponent ],
      imports: [ 
        RouterTestingModule,
        ReactiveFormsModule,
        AngularFireModule.initializeApp(environment.firebaseConfig)
    ],
    providers: [ 
      // { provider: AngularFireAuth, useValue: mockAngularFireAuth },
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

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it(`should have as title 'Connect-firebase-with-angular'`, () => {
    const fixture = TestBed.createComponent(LoginComponent);
    const app = fixture.debugElement.componentInstance;
    expect(app.title).toEqual('Connect-firebase-with-angular');
  });

  // it('.currentUser should be anonymous', inject([ AuthService ], (service: AuthService) => {
  //   Reflect.set(service, 'authState', authState);

  //   expect(service.currentUser).toBe(authState);
  // }));
 
});

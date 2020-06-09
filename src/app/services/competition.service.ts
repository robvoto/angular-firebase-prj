import { Injectable } from '@angular/core';
import { AngularFirestore } from '@angular/fire/firestore';
import { Competition } from '../model/competition.model'; 

@Injectable({
  providedIn: 'root'
})

export class CompetitionService {

  constructor(private firestore: AngularFirestore) { }

  get Competitions() {
    return this.firestore.collection('competitions').snapshotChanges();
  }

  get CompetitionTestCode() {
    //Getting a doc id that only rob.voto.au@gmail.com can see 
    return this.firestore.collection('competitions').doc<Competition>('Z6SViI2M874etyTg5ZX4').valueChanges();
  }

  updatePolicy(competition: Competition){
    delete competition.id;
    this.firestore.doc('competitions/' + competition.id).update(competition);
  }

  createCompetition(competition: Competition){
    return new Promise<any>((resolve, reject) =>{
        this.firestore
            .collection("competitions")
            .add(competition)
            .then(res => {}, err => reject(err));
    });
  }
}

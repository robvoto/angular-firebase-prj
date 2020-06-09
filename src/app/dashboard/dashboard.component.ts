import { Component, OnInit } from '@angular/core';
import { Competition } from '../model/competition.model';
import { CompetitionService } from '../services/competition.service';
import { AuthService } from '../services/auth.service'; 

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {

  competitions: Competition[];
  competition: Competition;

  constructor(
    private competitionService: CompetitionService,
    public authService: AuthService
  ) { }

  ngOnInit() { 
    this.competitionService.CompetitionTestCode.subscribe(
      data => { 
        this.competition = data;
        console.log(this.competition);
    });
  }

  // get collection of competitions
  private setCollectionCompetions() {
    this.competitionService.Competitions.subscribe(data => {
      
      this.competitions = data.map(e => {
        return {
          id: e.payload.doc.id,
          // ...e.payload.doc.data()  -- test this one
          division: e.payload.doc.data()['division']
        } as Competition;
      });

      console.log(this.competitions);
    });
  }


  logout() {
    this.authService.doLogout()
  }
}

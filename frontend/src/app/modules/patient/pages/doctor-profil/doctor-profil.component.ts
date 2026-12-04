import {ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {DoctorSearchService} from "../../../../core/services/doctor-search.service";
import {ActivatedRoute, Router} from "@angular/router";
import {FormControl, FormGroup} from "@angular/forms";
import {Doctor} from "../../../../core/data/models/doctor.model";

@Component({
  selector: 'app-doctor-profil',
  templateUrl: './doctor-profil.component.html',
  styleUrls: ['./doctor-profil.component.css']
})
export class DoctorProfilComponent implements OnInit {
  doctors!: any[];
  searchTerm= '';
  specialite= '';
  ville= '';
  count!: number;
  nom = '';
  constructor(
    private getDoctorService: DoctorSearchService,
    private route: ActivatedRoute,
  ) { }

  ngOnInit() {
    const nameParam = this.route.snapshot.paramMap.get('firstName');
    if (nameParam === null) {
      // handle the case where name is not provided
    } else {
      const id = + nameParam;
      this.getDoctorService.getDoctorByName(nameParam).subscribe(
        (res: any) => {
          this.nom = `${res.firstName} ${res.lastName}`;
          this.specialite = res.specialite;
          this.ville = res.ville
        },
        (err: any) => {
          console.error('An error occurred:', err);
        }
      );
    }
  }


}

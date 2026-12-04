import {ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {FormControl, FormGroup} from "@angular/forms";
import {Router, ActivatedRoute, ParamMap} from "@angular/router";
import { DoctorSearchService } from "../../../../core/services/doctor-search.service";
import {Doctor, DoctorResponse} from "../../../../core/data/models/doctor.model";

@Component({
  selector: 'app-search-doctor',
  templateUrl: './search-doctor.component.html',
  styleUrls: ['./search-doctor.component.css']
})
export class SearchDoctorComponent implements OnInit{
  searchForm!: FormGroup;
  doctors!: any[];
  searchTerm= '';
  specialite= '';
  ville= '';
  count!: number;
  spe = 'Medecin generaliste'

  constructor(
    private router: Router,
    private doctorSearchService: DoctorSearchService,
    private changeDetector: ChangeDetectorRef,
    private route: ActivatedRoute
  ) { }

  ngOnInit() {
    this.searchForm = new FormGroup({
      'searchTerm': new FormControl(null),
      'ville': new FormControl(null)
    });

    this.route.paramMap.subscribe(params => {
      let term = params.get('term');
      if (term !== null) {
        this.searchForm.get('searchTerm')?.setValue(decodeURIComponent(term));
      }
    });

    this.doctors = this.doctorSearchService.getDoctors() || [];
    this.changeDetector.detectChanges();
  }

  onSubmit() {
    this.doctorSearchService.searchDoctors(this.searchForm.value).subscribe(
      (response: { count: number; doctors: Doctor[] }) => {
        console.log(response);
        this.doctorSearchService.setDoctors(response.doctors);
        this.doctors = response.doctors;
        this.count = response.count;
        console.log('Total docteur trouvé: ', response.count); // Log the total count
        this.doctorSearchService.setSearchResult(this.count);

        let term = this.searchForm.get('searchTerm')?.value || `${this.spe}`;

        this.router.navigate(['/search', encodeURIComponent(term)]);
      },
      error => {
        console.error(error);
      }
    );
  }

  onValueChange(value: Date): void {
    console.log(`Current value: ${value}`);
  }

  onPanelChange(change: { date: Date; mode: string }): void {
    console.log(`Current value: ${change.date}`);
    console.log(`Current mode: ${change.mode}`);
  }
}

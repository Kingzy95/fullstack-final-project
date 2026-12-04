import {Component, OnInit, ChangeDetectorRef } from '@angular/core';
import {ActivatedRoute, Router} from "@angular/router";
import {DoctorSearchService} from "../../../../core/services/doctor-search.service";
import {Doctor} from "../../../../core/data/models/doctor.model";
import {FormControl, FormGroup} from "@angular/forms";


@Component({
  selector: 'app-search',
  templateUrl: './search.component.html',
  styleUrls: ['./search.component.css']
})
export class SearchComponent {

}

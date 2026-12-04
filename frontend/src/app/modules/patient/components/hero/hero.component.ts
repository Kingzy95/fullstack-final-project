import {ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {FormControl, FormGroup} from "@angular/forms";
import {Router} from "@angular/router";
import { DoctorSearchService } from "../../../../core/services/doctor-search.service";
import {Doctor, DoctorResponse} from "../../../../core/data/models/doctor.model";

@Component({
  selector: 'app-hero',
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.css']
})
export class HeroComponent{

}

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import {BehaviorSubject, Observable} from 'rxjs';
import {environment} from "../../../environments/environment";
import {Doctor, DoctorResponse} from "../data/models/doctor.model";

@Injectable({
  providedIn: 'root'
})
export class DoctorSearchService {
  private doctors!: any[];
  private searchResult = new BehaviorSubject<number>(0);
  currentSearchResult = this.searchResult.asObservable();

  constructor(private http: HttpClient) { }

  searchDoctors(data: any): Observable<{ count: number; doctors: Doctor[] }> {
    return this.http.get<{ count: number; doctors: Doctor[] }>(`${environment.API}/doctors/search`, { params: data });
  }

  getDoctorById(id: number) {
    return this.http.get<Doctor>(`${environment.API}/doctors/findDocById/${id}`);
  }

  getDoctorByName(firstName: string) {
    return this.http.get<Doctor>(`${environment.API}/doctors/findDocByName/${firstName}`);
  }

  setDoctors(doctors: any[]) {
    this.doctors = doctors;
  }

  getDoctors(): any[] {
    return this.doctors;
  }

  setSearchResult(count: number) {
    this.searchResult.next(count);
  }

}

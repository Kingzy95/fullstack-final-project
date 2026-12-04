import { NgModule } from '@angular/core';
import { RouterModule, Routes } from "@angular/router";
import {HomeComponent} from "./pages/home/home.component";
import {LoginComponent} from "./auth/login/login.component";
import {RegisterComponent} from "./auth/register/register.component";
import {ProfileComponent} from "./pages/profile/profile.component";
import {RedirectAuthGuard} from "../../core/guards/redirect-auth.guard";
import {AuthGuard} from "../../core/guards/auth.guard";
import {ErrorComponent} from "./pages/error/error.component";
import {SearchComponent} from "./pages/search/search.component";
import {DocumentsComponent} from "./pages/documents/documents.component";
import {DoctorProfilComponent} from "./pages/doctor-profil/doctor-profil.component";


const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'login', component: LoginComponent, canActivate: [RedirectAuthGuard] },
  { path: 'register', component: RegisterComponent, canActivate: [RedirectAuthGuard] },
  { path: 'account/edit', component: ProfileComponent, canActivate: [AuthGuard] },
  { path: '404', component: ErrorComponent },
  { path: 'search/:term', component: SearchComponent },
  { path: 'account/documents', component: DocumentsComponent },
  { path: 'profil/:firstName', component: DoctorProfilComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PatientRoutingModule { }

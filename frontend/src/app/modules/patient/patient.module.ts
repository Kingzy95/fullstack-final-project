import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import {HomeComponent} from "./pages/home/home.component";
import {ForgotComponent} from "./auth/forgot/forgot.component";
import {HeroComponent} from "./components/hero/hero.component";
import {LoginComponent} from "./auth/login/login.component";
import {RegisterComponent} from "./auth/register/register.component";
import {ResetComponent} from "./auth/reset/reset.component";
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {AuthenticatorComponent} from "./auth/login/authenticator/authenticator.component";
import {FormComponent} from "./auth/login/form/form.component";
import {PatientRoutingModule} from "./patient-routing.module";
import {CategoriesComponent} from "./components/categories/categories.component";
import {StatsComponent} from "./components/stats/stats.component";
import {CommonModule, NgOptimizedImage} from '@angular/common';
import {NavbarComponent} from "./components/navbar/navbar.component";
import {FooterComponent} from "./components/footer/footer.component";
import {ProfileComponent} from "./pages/profile/profile.component";
import {NzLayoutModule} from "ng-zorro-antd/layout";
import {NzIconModule} from "ng-zorro-antd/icon";
import {NzToolTipModule} from "ng-zorro-antd/tooltip";
import {NzMenuModule} from "ng-zorro-antd/menu";
import {NzBreadCrumbModule} from "ng-zorro-antd/breadcrumb";
import {IconsProviderModule} from "../../icons-provider.module";
import { ErrorComponent } from './pages/error/error.component';
import { DocumentsComponent } from './pages/documents/documents.component';
import { SearchComponent } from './pages/search/search.component';
import {NzEmptyModule} from "ng-zorro-antd/empty";
import { NZ_ICONS } from 'ng-zorro-antd/icon';
import {IconDefinition} from "@ant-design/icons-angular";
import * as AllIcons from '@ant-design/icons-angular/icons';
import {NzAvatarModule} from "ng-zorro-antd/avatar";
import {NzCalendarModule} from "ng-zorro-antd/calendar";
import {NzBadgeModule} from "ng-zorro-antd/badge";
import { SearchDoctorComponent } from './components/search-doctor/search-doctor.component';
import {NzFormModule} from "ng-zorro-antd/form";
import {NzInputModule} from "ng-zorro-antd/input";
import {NzSelectModule} from "ng-zorro-antd/select";
import {NzButtonModule} from "ng-zorro-antd/button";
import {NzCheckboxModule} from "ng-zorro-antd/checkbox";
import { DoctorProfilComponent } from './pages/doctor-profil/doctor-profil.component';
import { NzDividerModule } from 'ng-zorro-antd/divider';
import { NzTimelineModule } from 'ng-zorro-antd/timeline';
import { AppointmentComponent } from './pages/appointment/appointment.component';

const antDesignIcons = AllIcons as {
  [key: string]: IconDefinition;
};
const icons: IconDefinition[] = Object.keys(antDesignIcons).map(key => antDesignIcons[key])

@NgModule({
  imports: [
    CommonModule,
    ReactiveFormsModule,
    PatientRoutingModule,
    NzLayoutModule,
    NzIconModule,
    NzToolTipModule,
    NzMenuModule,
    NzBreadCrumbModule,
    IconsProviderModule,
    NzEmptyModule,
    NzAvatarModule,
    FormsModule,
    NzCalendarModule,
    NzBadgeModule,
    MatSnackBarModule,
    NzFormModule,
    NzInputModule,
    NzSelectModule,
    NzButtonModule,
    NzCheckboxModule,
    NgOptimizedImage,
    NzDividerModule,
    NzTimelineModule,
  ],
  declarations: [
    LoginComponent,
    FormComponent,
    AuthenticatorComponent,
    ForgotComponent,
    RegisterComponent,
    ResetComponent,
    HeroComponent,
    HomeComponent,
    NavbarComponent,
    StatsComponent,
    CategoriesComponent,
    FooterComponent,
    ProfileComponent,
    ErrorComponent,
    DocumentsComponent,
    SearchComponent,
    NavbarComponent,
    SearchDoctorComponent,
    DoctorProfilComponent,
    AppointmentComponent,
  ],
  providers: [
    {
      provide: NZ_ICONS,
      useValue: icons
    }
  ],
  exports: [
    NavbarComponent,
    HeroComponent
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class PatientModule { }

import { NgModule } from "@angular/core";
import { HomeComponent } from './pages/home/home.component';
import { RegisterComponent } from './auth/register/register.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import {DoctorRoutingModule} from "./doctor-routing.module";
import {NgIf} from "@angular/common";
import { HeroComponent } from './components/hero/hero.component';
import {LoginComponent} from "./auth/login/login.component";
import {FormComponent} from "./auth/login/form/form.component";
import {AuthenticatorComponent} from "./auth/login/authenticator/authenticator.component";
import {ReactiveFormsModule} from "@angular/forms";
import {IconsProviderModule} from "../../icons-provider.module";
import {NzLayoutModule} from "ng-zorro-antd/layout";
import {NzMenuModule} from "ng-zorro-antd/menu";
import { NzBreadCrumbModule } from 'ng-zorro-antd/breadcrumb';
import {NzPaginationModule} from "ng-zorro-antd/pagination";
import {DashboardModule} from "./dashboard/dashboard.module";
import {SidebarComponent} from "./dashboard/components/sidebar/sidebar.component";

@NgModule({
  imports: [
    DoctorRoutingModule,
    DashboardModule,
    NgIf,
    ReactiveFormsModule,
    IconsProviderModule,
    NzLayoutModule,
    NzMenuModule,
    NzBreadCrumbModule,
    NzPaginationModule,
  ],
  declarations: [
    HomeComponent,
    RegisterComponent,
    LoginComponent,
    NavbarComponent,
    HeroComponent,
    FormComponent,
    AuthenticatorComponent,
    SidebarComponent,
  ],
  providers: [
  ],
  exports: [
    SidebarComponent
  ],
  schemas: [
  ]
})
export class DoctorModule { }

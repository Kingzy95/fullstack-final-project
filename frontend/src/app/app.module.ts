import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import {HTTP_INTERCEPTORS, HttpClientModule} from "@angular/common/http";
import {NzLayoutModule} from "ng-zorro-antd/layout";
import {BrowserAnimationsModule} from "@angular/platform-browser/animations";
import {IconsProviderModule} from "./icons-provider.module";
import {NzMenuModule} from "ng-zorro-antd/menu";
import {NzToolTipModule} from "ng-zorro-antd/tooltip";
import {NzTableModule} from "ng-zorro-antd/table";
import {NzCardModule} from "ng-zorro-antd/card";
import {AuthInterceptor} from "./modules/patient/auth/auth.interceptor";
import { NZ_I18N } from 'ng-zorro-antd/i18n';
import { fr_FR } from 'ng-zorro-antd/i18n';
import { registerLocaleData } from '@angular/common';
import fr from '@angular/common/locales/fr';
import { FormsModule } from '@angular/forms';
import {NzBreadCrumbModule} from "ng-zorro-antd/breadcrumb";
import { NZ_ICONS } from 'ng-zorro-antd/icon';
import {IconDefinition} from "@ant-design/icons-angular";
import * as AllIcons from '@ant-design/icons-angular/icons';
import {DoctorModule} from "./modules/doctor/doctor.module";
import {PatientModule} from "./modules/patient/patient.module";

const antDesignIcons = AllIcons as {
  [key: string]: IconDefinition;
};
const icons: IconDefinition[] = Object.keys(antDesignIcons).map(key => antDesignIcons[key])

registerLocaleData(fr);


@NgModule({
  declarations: [
    AppComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    BrowserAnimationsModule,
    IconsProviderModule,
    NzLayoutModule,
    NzMenuModule,
    NzToolTipModule,
    NzTableModule,
    NzCardModule,
    FormsModule,
    NzBreadCrumbModule,
    DoctorModule,
    PatientModule,
  ],
  providers: [
    {
      provide: HTTP_INTERCEPTORS,
      useClass: AuthInterceptor,
      multi: true,
    },
    {
      provide: NZ_I18N,
      useValue: fr_FR
    },
    {
      provide: NZ_ICONS,
      useValue: icons
    }
  ],
  exports: [
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }

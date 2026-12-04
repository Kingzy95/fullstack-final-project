import {NgModule} from "@angular/core";
import {DashboardRoutingModule} from "./dashboard-routing.module";
import {NzLayoutModule} from "ng-zorro-antd/layout";
import {NzIconModule} from "ng-zorro-antd/icon";
import {NzBreadCrumbModule} from "ng-zorro-antd/breadcrumb";
import {DashboardComponent} from "./pages/dashboard/dashboard.component";
import {NzMenuModule} from "ng-zorro-antd/menu";
import {DoctorModule} from "../doctor.module";

@NgModule({
  imports: [
    DashboardRoutingModule,
    NzLayoutModule,
    NzIconModule,
    NzBreadCrumbModule,
    NzMenuModule,
    DoctorModule,
  ],
  declarations: [
    DashboardComponent,
  ],
  providers: [
  ],
  exports: [
  ],
  schemas: [
  ]
})
export class DashboardModule {}

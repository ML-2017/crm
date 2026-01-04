import { NgModule } from '@angular/core';
import { SharedModule } from '@shared/shared.module';
import { MainDataRoutingModule } from './main-routing.module';
import { MainDataBusinessManageListComponent } from './business-manage/list/list.component';
import { MainDataBusinessManageEditComponent } from './business-manage/edit/edit.component';
import { MainDataBusinessManageDeliveryComponent } from './business-manage/delivery/delivery.component';
import { MainDataTerminalManageListComponent } from './terminal-manage/list/list.component';
import { MainDataTerminalManageEditComponent } from './terminal-manage/edit/edit.component';
import { MainDataTerminalManageDetailComponent } from './terminal-manage/detail/detail.component';
import { MainDataBusinessMaintenanceListComponent } from './business-maintenance/list/list.component';
import { MainDataBindGoodsComponent } from './business-maintenance/bind-goods/bind-goods.component';
import { MainDataBusinessMaintenanceEditComponent } from './business-maintenance/edit/edit.component';
import { MainDataCommerceStockListComponent } from './commerce-stock/list/list.component';
import { MainDataCommerceStockLogComponent } from './commerce-stock/log/log.component';
import { MainDataCommerceStockEditComponent } from './commerce-stock/edit/edit.component';
import { MainDataQualificationManagementComponent } from './qualification-management/list/list.component';
import { QualificationManagementEditComponent } from './qualification-management/edit/edit.component';
import { MainDataSectionOfficeListComponent } from './section-office/list/list.component';
import { MainDataSectionOfficeEditComponent } from './section-office/edit/edit.component';
import { MainDataDoctorsListComponent } from './doctors/list/list.component';
import { MainDataDoctorsEditComponent } from './doctors/edit/edit.component';
import { MainDataHospitalChangeComponent } from './hospital-change/list/list.component';
import { MainDataHospitalChangetDetailComponent } from './hospital-change/detail/detail.component';
import { MainDataDoctorChangeComponent } from './doctor-change/list/list.component';
import { MainDataDoctorChangetDetailComponent } from './doctor-change/detail/detail.component';
import { BusinessMlistViewComponent } from './business-manage/view/view.component';
import { BusinessMlistEditDetailComponent } from './business-manage/edit-detail/edit-detail.component';
import { BusinessMlistDetailEditComponent } from './business-manage/detail-edit/detail-edit.component';
import { MainDataTerminalManageTerminalMergeComponent } from './terminal-manage/terminal-merge/terminal-merge.component';
import { MainDataTerminalManageAddTerminalComponent } from './terminal-manage/add-terminal/add-terminal.component';

const COMPONENTS = [
    MainDataBusinessManageListComponent,
    MainDataTerminalManageListComponent,
    MainDataBusinessMaintenanceListComponent,
    MainDataCommerceStockListComponent,
    MainDataQualificationManagementComponent,
    MainDataSectionOfficeListComponent,
    MainDataDoctorsListComponent,
    MainDataHospitalChangeComponent,
    MainDataDoctorChangeComponent,
];
const COMPONENTS_NOROUNT = [
    MainDataBusinessManageEditComponent,
    MainDataBusinessManageDeliveryComponent,
    MainDataTerminalManageEditComponent,
    MainDataTerminalManageDetailComponent,
    MainDataBindGoodsComponent,
    MainDataBusinessMaintenanceEditComponent,
    MainDataCommerceStockLogComponent,
    MainDataCommerceStockEditComponent,
    QualificationManagementEditComponent,
    MainDataSectionOfficeEditComponent,
    MainDataDoctorsEditComponent,
    MainDataHospitalChangetDetailComponent,
    MainDataDoctorChangetDetailComponent,
    BusinessMlistViewComponent,
    BusinessMlistEditDetailComponent,
    BusinessMlistDetailEditComponent,
    MainDataTerminalManageTerminalMergeComponent,
    MainDataTerminalManageAddTerminalComponent
];

@NgModule({
  imports: [
    SharedModule,
    MainDataRoutingModule,
  ],
  declarations: [
    ...COMPONENTS,
    ...COMPONENTS_NOROUNT
  ],
  entryComponents: COMPONENTS_NOROUNT
})
export class MainDataModule { }

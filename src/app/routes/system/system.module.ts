import { NgModule } from '@angular/core';
import { SharedModule } from '@shared/shared.module';
import { LogModule } from '../log/log.module';
import { SystemRoutingModule } from './system-routing.module';
import { ApprovalStreamListComponent } from './approval-stream/list/list.component';
import { ApprovalStreamViewComponent } from './approval-stream/view/view.component';
import { ApprovalStreamEditComponent } from './approval-stream/edit/edit.component';
import { ApprovalStreamStepComponent } from './approval-stream/step/step.component';
import { ApprovalStreamChangetComponent } from './approval-stream/change/change.component';
import { ApprovalStreamResetFlowComponent } from './approval-stream/reset-flow/reset-flow.component';
import { CustomerMigrateListComponent } from './customer-migrate/list/list.component';
import { CustomerMigrateEditComponent } from './customer-migrate/edit/edit.component';
import { CustomerMigrateRegionTransferComponent } from './customer-migrate/region-transfer/region-transfer.component';
import { CustomerMigrateAllTransferComponent } from './customer-migrate/all-transfer/all-transfer.component';
import { DdlListComponent } from './ddl/list/list.component';
import { DdlEditComponent } from './ddl/edit/edit.component';
import { SettingListComponent } from './setting/list/list.component';
import { SystemDeptSettingListComponent } from './dept-setting/list/list.component';
import { SystemDeptSettingEditComponent } from './dept-setting/edit/edit.component';
import { SystemBusinessGroupListComponent } from './business-group/list/list.component';
import { SystemBusinessGroupEditComponent } from './business-group/edit/edit.component';

const COMPONENTS = [
  ApprovalStreamListComponent,
  ApprovalStreamViewComponent,
  CustomerMigrateListComponent,
  DdlListComponent,
  SettingListComponent,
  SystemDeptSettingListComponent,
  SystemBusinessGroupListComponent];
const COMPONENTS_NOROUNT = [
  ApprovalStreamEditComponent,
  ApprovalStreamStepComponent,
  ApprovalStreamResetFlowComponent,
  ApprovalStreamChangetComponent,
  CustomerMigrateEditComponent,
  CustomerMigrateRegionTransferComponent,
  CustomerMigrateAllTransferComponent,
  DdlEditComponent,
  SystemDeptSettingEditComponent,
  SystemBusinessGroupEditComponent];

@NgModule({
  imports: [
    SharedModule,
    LogModule,
    SystemRoutingModule,
  ],
  declarations: [
    ...COMPONENTS,
    ...COMPONENTS_NOROUNT
  ],
  entryComponents: COMPONENTS_NOROUNT
})
export class SystemModule { }

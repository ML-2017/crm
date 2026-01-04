import { NgModule } from '@angular/core';
import { SharedModule } from '@shared/shared.module';
import { InquireRoutingModule } from './inquire-routing.module';
import { InquireFpInfoListComponent } from './fpInfo/list/list.component';
import { InquireLogisticsListComponent } from './logistics/list/list.component';
import { RegulatoryCodeListComponent } from './regulatory-code/list/list.component';
import { CheckBoxCodeComponent } from './regulatory-code/check-box-code/check-box-code.component';

const COMPONENTS = [InquireFpInfoListComponent, InquireLogisticsListComponent, RegulatoryCodeListComponent, CheckBoxCodeComponent];
const COMPONENTS_NOROUNT = [CheckBoxCodeComponent];

@NgModule({
  imports: [SharedModule, InquireRoutingModule],
  declarations: [...COMPONENTS, ...COMPONENTS_NOROUNT],
  entryComponents: COMPONENTS_NOROUNT,
})
export class InquireModule { }

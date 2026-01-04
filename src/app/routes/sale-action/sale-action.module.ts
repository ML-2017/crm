import { NgModule } from '@angular/core';
import { SharedModule } from '@shared/shared.module';
import { BasisRoutingModule } from './sale-action-routing.module';
import { BasisCustomerVisitComponent } from './customer-visit/list/list.component';
import { BasisHospitalVisitComponent } from './hospital-visit/list/list.component';
import { BasisEvectionComponent } from './evection/list/list.component';
import { BasisEvectionEditComponent } from './evection/edit/edit.component';
import { BasisEvectionViewComponent } from './evection/view/view.component';
import { BasisConferenceComponent } from './conference/list/list.component';
import { BasisConferenceEditComponent } from './conference/edit/edit.component';
import { BasisConferenceViewComponent } from './conference/view/view.component';
import { BasisEvectionDetailListComponent } from './evection/detail/detail-list.component';
import { BasisOaSummariseEditComponent } from './evection/oa-summarise-form/edit.component';
import { BasisSummarizeComponent } from './conference/meetingSummarize/summarize.component';
import { BasisProtocolRecordComponent } from './conference/protocolRecord/protocol.component';
import { BasisConferenceHandleMeetingComponent } from './conference/handleMeeting/handleMeeting.component';
import { BasisHospitalExploitComponent } from './hospital-exploit/list/list.component';
import { SaleActionHospitalExploitEditComponent } from './hospital-exploit/edit/edit.component';
import { SaleActionHospitalExploitDevFollowComponent } from './hospital-exploit/dev-follow/dev-follow.component';
import { SaleActionHospitalExploitViewComponent } from './hospital-exploit/view/view.component';
import { SaleActionHospitalExploitGoodsPatternComponent } from './hospital-exploit/goodsPattern/goodsPattern.component';
import { SaleActionHospitalExploitCustomerPatternComponent } from './hospital-exploit/customerPattern/customerPattern.component';
import { SaleActionHospitalExploitPharmacyMeetingComponent } from './hospital-exploit/pharmacyMeeting/pharmacyMeeting.component';
import { BasisCustomerVisitEditComponent } from './customer-visit/edit/edit.component';
import { BasisHospitalVisitEditComponent } from './hospital-visit/edit/edit.component';
import { NzResizableModule } from 'ng-zorro-antd/resizable';
import { SaleActionBusinessVisitListComponent } from './business-visit/list/list.component';
import { SaleActionTerminalVisitListComponent } from './terminal-visit/list/list.component';
import { SaleActionOutgoingAnagementComponent } from './outgoing-anagement/list/list.component';
import { SaleActionOutgoingAnagementEditComponent } from './outgoing-anagement/edit/edit.component';
import { SaleActionOutgoingAnagementClientEditComponent } from './outgoing-anagement/client-add/edit.component';
import { SaleActionOutgoingAnagementHospitalEditComponent } from './outgoing-anagement/hospital-add/edit.component';
import { SaleActionOutgoingAnagementTerminalEditComponent } from './outgoing-anagement/terminal-add/edit.component';
import { SaleActionOutgoingAnagementbBusinessEditComponent } from './outgoing-anagement/business-add/edit.component';
import { SaleActionOutgoingAnagementNotVisitEditComponent } from './outgoing-anagement/not-visit-add/edit.component';
import { SaleActionHospitalHelpComponent } from './hospital-help/list/list.component';
import { SaleActionHospitalHelpEditComponent } from './hospital-help/edit/edit.component';
import { SaleActionHospitalHelpHelpdefenseSummarizeComponent } from './hospital-help/helpdefense-summarize/edit.component';
import { SaleActionHospitalHelpViewComponent } from './hospital-help/view/view.component';
import { SaleActionHospitalExploitEditOtcComponent } from './hospital-exploit/edit-otc/edit.component';
import { SaleActionHospitalExploitEditPersonComponent } from './hospital-exploit/edit-person/edit.component';
import { SaleActionHospitalExploitEditStatusComponent } from './hospital-exploit/edit-status/edit.component';
import { BasisConferenceAddMaterialComponent } from './conference/addMaterial/addMaterial.component';
import { SaleActionHospitalHelpAddMaterialComponent } from './hospital-help/addMaterial/addMaterial.component';
import { SaleActionHospitalExploitDeliveryPatternComponent } from './hospital-exploit/deliveryPattern/deliveryPattern.component';
import { SaleActionTwoRateListComponent } from './two-rate/list/list.component';
import { SaleActionTwoRateEditComponent } from './two-rate/edit/edit.component';
import { SaleActionTwoRateCheckFlowComponent } from './two-rate/check-flow/check-flow.component';
import { SaleActionTwoRateFlowPutComponent } from './two-rate/flow-put/flow-put.component';

const COMPONENTS = [
  BasisCustomerVisitComponent,
  BasisHospitalVisitComponent,
  BasisEvectionComponent,
  BasisConferenceComponent,
  BasisEvectionDetailListComponent,
  BasisHospitalExploitComponent,
  SaleActionBusinessVisitListComponent,
  SaleActionTerminalVisitListComponent,
  SaleActionOutgoingAnagementComponent,
  SaleActionHospitalHelpComponent,
  SaleActionTwoRateListComponent
];
const COMPONENTS_NOROUNT = [
  BasisEvectionEditComponent,
  BasisEvectionViewComponent,
  BasisConferenceEditComponent,
  BasisConferenceViewComponent,
  BasisEvectionDetailListComponent,
  BasisOaSummariseEditComponent,
  BasisSummarizeComponent,
  BasisProtocolRecordComponent,
  BasisConferenceHandleMeetingComponent,
  SaleActionHospitalExploitEditComponent,
  SaleActionHospitalExploitDevFollowComponent,
  SaleActionHospitalExploitViewComponent,
  SaleActionHospitalExploitGoodsPatternComponent,
  SaleActionHospitalExploitCustomerPatternComponent,
  SaleActionHospitalExploitPharmacyMeetingComponent,
  BasisCustomerVisitEditComponent,
  BasisHospitalVisitEditComponent,
  SaleActionOutgoingAnagementEditComponent,
  SaleActionOutgoingAnagementClientEditComponent,
  SaleActionOutgoingAnagementHospitalEditComponent,
  SaleActionOutgoingAnagementTerminalEditComponent,
  SaleActionOutgoingAnagementbBusinessEditComponent,
  SaleActionOutgoingAnagementNotVisitEditComponent,
  SaleActionHospitalHelpEditComponent,
  SaleActionHospitalHelpHelpdefenseSummarizeComponent,
  SaleActionHospitalHelpViewComponent,
  SaleActionHospitalExploitEditOtcComponent,
  SaleActionHospitalExploitEditPersonComponent,
  SaleActionHospitalExploitEditStatusComponent,
  BasisConferenceAddMaterialComponent,
  SaleActionHospitalHelpAddMaterialComponent,
  SaleActionHospitalExploitDeliveryPatternComponent,
  SaleActionTwoRateEditComponent,
  SaleActionTwoRateCheckFlowComponent,
  SaleActionTwoRateFlowPutComponent
];

@NgModule({
  imports: [SharedModule, BasisRoutingModule, NzResizableModule],
  declarations: [...COMPONENTS, ...COMPONENTS_NOROUNT],
  entryComponents: COMPONENTS_NOROUNT,
})
export class saleActionModule { }

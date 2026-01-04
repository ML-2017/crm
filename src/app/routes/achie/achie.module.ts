import { NgModule } from '@angular/core';
import { SharedModule } from '@shared/shared.module';
import { AchieRoutingModule } from './achie-routing.module';
import { AchieReachListComponent } from './reach/list/list.component';
import { AchieSettingListComponent } from './setting/list/list.component';
import { AchieDevListListComponent } from './dev/list/list.component';
import { AchieListListComponent } from './list/list/list.component';
import { AchieEditEditComponent } from './list/edit/edit.component';
import { AchieListReleaseComponent } from './list/release/release.component';
import { AchieReachDtlComponent } from './reach/dtl/dtl.component';
import { AchieDevReachComponent } from './dev/reach/reach.component';
import { AchieDevDtlListComponent } from './dev/dtl-list/dtl-list.component';
import { AchieHospitalQuantityListComponent } from './hospital-quantity/list/list.component';
import { AchieHospitalQuantityEditComponent } from './hospital-quantity/edit/edit.component';
import { AchieSettingEditComponent } from './setting/edit/edit.component';
import { AchiePerformanceScoreListComponent } from './performanceScore/list/list.component';
import { AchiePerformanceMoneyListComponent } from './performanceMoney/list/list.component';
import { AchieScoreTranslationListComponent } from './scoreTranslation/list/list.component';
import { AchieScoreTranslationEditComponent } from './scoreTranslation/edit/edit.component';
import { AchieScoreReprintListComponent } from './scoreReprint/list/list.component';
import { AchieScoreReprintEditComponent } from './scoreReprint/edit/edit.component';
import { AchieTargetTerminalListComponent } from './target-terminal/list/list.component';
import { AchieTargetTerminalEditComponent } from './target-terminal/edit/edit.component';
import { AchieTargetTerminalFlowStatisticsComponent } from './target-terminal/flow-statistics/flow-statistics.component';
import { AchieThreeTerminalSomListComponent } from './three-terminal-som/list/list.component';
import { AchieThreeTerminalSomEditComponent } from './three-terminal-som/edit/edit.component';
import { AchieSecondControlTargetListComponent } from './second-control-target/list/list.component';
import { AchieSecondControlTargetEditComponent } from './second-control-target/edit/edit.component';
import { AchieBehaviorDailyComponent } from './behavior-daily/list/list.component';
import { AchieTerminalDevListComponent } from './terminal-dev-list/list/list.component';
import { AchieTerminalDevEditComponent } from './terminal-dev-list/edit/edit.component';
import { AchieTerminalDevEditPlanComponent } from './terminal-dev-list/edit-plan/edit.component';
import { AchieTerminalDevEditPersonComponent } from './terminal-dev-list/edit-person/edit.component';
import { AchieMeetingListComponent } from './meeting/list/list.component';
import { AchieMeetingEditComponent } from './meeting/edit/edit.component';
import { AchieTerminalDevTargetExecuteListComponent } from './terminal-dev-target-execute/list/list.component';
import { AchieMajorProductsListComponent } from './major-products/list/list.component';
import { AchieBehaviorMedicalListComponent } from './behavior-medical/list/list.component';
import { AchieBehaviorMedicalEditComponent } from './behavior-medical/edit/edit.component';
import { AchieWorkDailyListComponent } from './work-daily/list/list.component';
import { AchieHospitalQuantityFlowListComponent } from './hospital-quantity/flow-list/flow-list.component';


const COMPONENTS = [
  AchieReachListComponent,
  AchieSettingListComponent,
  AchieDevListListComponent,
  AchieListListComponent,
  AchieReachDtlComponent,
  AchieDevReachComponent,
  AchieDevDtlListComponent,
  AchieHospitalQuantityListComponent,
  AchiePerformanceScoreListComponent,
  AchiePerformanceMoneyListComponent,
  AchieScoreTranslationListComponent,
  AchieScoreReprintListComponent,
  AchieTargetTerminalListComponent,
  AchieThreeTerminalSomListComponent,
  AchieSecondControlTargetListComponent,
  AchieBehaviorDailyComponent,
  AchieTerminalDevListComponent,
  AchieMeetingListComponent,
  AchieBehaviorMedicalListComponent,
  AchieTerminalDevTargetExecuteListComponent,
  AchieMajorProductsListComponent,
  AchieWorkDailyListComponent
];
const COMPONENTS_NOROUNT = [
  AchieEditEditComponent,
  AchieListReleaseComponent,
  AchieDevDtlListComponent,
  AchieHospitalQuantityEditComponent,
  AchieSettingEditComponent,
  AchieScoreTranslationEditComponent,
  AchieScoreReprintEditComponent,
  AchieTargetTerminalEditComponent,
  AchieTargetTerminalFlowStatisticsComponent,
  AchieThreeTerminalSomEditComponent,
  AchieSecondControlTargetEditComponent,
  AchieTerminalDevEditComponent,
  AchieTerminalDevEditPlanComponent,
  AchieTerminalDevEditPersonComponent,
  AchieMeetingEditComponent,
  AchieBehaviorMedicalEditComponent,
  AchieHospitalQuantityFlowListComponent];

@NgModule({
  imports: [
    SharedModule,
    AchieRoutingModule
  ],
  declarations: [
    ...COMPONENTS,
    ...COMPONENTS_NOROUNT
  ],
  entryComponents: COMPONENTS_NOROUNT
})
export class AchieModule { }

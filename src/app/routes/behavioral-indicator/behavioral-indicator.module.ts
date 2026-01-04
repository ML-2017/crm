import { NgModule } from '@angular/core';
import { SharedModule } from '@shared/shared.module';
import { behavioralIndicatorRoutingModule } from './behavioral-indicator-routing.module';
import { NzResizableModule } from 'ng-zorro-antd/resizable';
import { BehavioralIndicatorReleaseBehavioTargetListComponent } from './release-behavio-target/list/list.component';
import { BehavioralIndicatorReleaseBehavioTargetEditComponent } from './release-behavio-target/edit/edit.component';
import { BehavioralIndicatorReleaseBehavioTargetResidentCityComponent } from './release-behavio-target/resident-city/resident-city.component';

const COMPONENTS = [BehavioralIndicatorReleaseBehavioTargetListComponent];
const COMPONENTS_NOROUNT = [
  BehavioralIndicatorReleaseBehavioTargetEditComponent,
  BehavioralIndicatorReleaseBehavioTargetResidentCityComponent,
];

@NgModule({
  imports: [SharedModule, behavioralIndicatorRoutingModule, NzResizableModule],
  declarations: [...COMPONENTS, ...COMPONENTS_NOROUNT],
  entryComponents: COMPONENTS_NOROUNT,
})
export class behavioralIndicatorModule {}

import { NgModule } from '@angular/core';
import { SharedModule } from '@shared/shared.module';
import { LogRoutingModule } from './log-routing.module';
import { LogListComponent } from './list/list.component';

const COMPONENTS = [
  LogListComponent];
const COMPONENTS_NOROUNT = [];

@NgModule({
  imports: [
    SharedModule,
    LogRoutingModule
  ],
  declarations: [
    ...COMPONENTS,
    ...COMPONENTS_NOROUNT
  ],
  entryComponents: COMPONENTS_NOROUNT
})
export class LogModule { }

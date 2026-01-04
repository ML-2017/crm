import { NgModule } from '@angular/core';
import { SharedModule } from '@shared/shared.module';
import { IndustryRoutingModule } from './industry-routing.module';
import { IndustryTerminalListComponent } from './terminal/list/list.component';
import { IndustryTerminalEditComponent } from './terminal/edit/edit.component';

const COMPONENTS = [IndustryTerminalListComponent];
const COMPONENTS_NOROUNT = [IndustryTerminalEditComponent];

@NgModule({
  imports: [SharedModule, IndustryRoutingModule],
  declarations: [...COMPONENTS, ...COMPONENTS_NOROUNT],
  entryComponents: COMPONENTS_NOROUNT,
})
export class IndustryModule {}

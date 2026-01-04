import { NgModule } from '@angular/core';
import { SharedModule } from '@shared/shared.module';
import { OtherRoutingModule } from './other-routing.module';
import { OtherMerviceMsgServiceComponent } from './mervice-msg/service/service.component';
import { OtherAttachListComponent } from './attach/list/list.component';
import { OtherAttachEditComponent } from './attach/edit/edit.component';
import { OtherArticleListComponent } from './article/list/list.component';
import { OtherArticleEditComponent } from './article/edit/edit.component';

const COMPONENTS = [
  OtherMerviceMsgServiceComponent,
  OtherAttachListComponent,
  OtherArticleListComponent,
];
const COMPONENTS_NOROUNT = [
  OtherAttachEditComponent,
  OtherArticleEditComponent,
];

@NgModule({
  imports: [SharedModule, OtherRoutingModule],
  declarations: [...COMPONENTS, ...COMPONENTS_NOROUNT],
  entryComponents: COMPONENTS_NOROUNT,
})
export class OtherModule {}
